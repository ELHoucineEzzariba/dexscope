import { useDeferredValue, useEffect, useMemo, useRef } from 'react'
import { keepPreviousData, useQueries, useQuery } from '@tanstack/react-query'
import { Link, useSearchParams } from 'react-router-dom'
import { getIdFromUrl, getPokemon, getPokemonIndex, getPokemonNamesByType, getPokemonTypes } from '../api'
import { PokemonCard, PokemonCardSkeleton } from '../components/PokemonCard'
import { SearchIcon } from '../components/Icons'
import { useFavorites } from '../hooks/useFavorites'
import { matchesSearch, TYPE_LABELS } from '../utils'

const PAGE_SIZE = 24
const ARTWORK = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork'

export function PokedexPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('search') ?? ''
  const type = searchParams.get('type') ?? ''
  const page = Math.max(1, Number(searchParams.get('page') ?? 1) || 1)
  const deferredSearch = useDeferredValue(search)
  const { favorites, toggleFavorite } = useFavorites()

  const indexQuery = useQuery({ queryKey: ['pokemon-index'], queryFn: ({ signal }) => getPokemonIndex(signal), staleTime: Infinity })
  const typesQuery = useQuery({ queryKey: ['pokemon-types'], queryFn: ({ signal }) => getPokemonTypes(signal), staleTime: Infinity })
  const typeQuery = useQuery({
    queryKey: ['pokemon-type', type],
    queryFn: ({ signal }) => getPokemonNamesByType(type, signal),
    enabled: Boolean(type),
    staleTime: Infinity,
  })

  const filtered = useMemo(() => {
    const list = indexQuery.data?.results ?? []
    return list.filter((pokemon) => {
      const id = getIdFromUrl(pokemon.url)
      const matchesType = !type || typeQuery.data?.has(pokemon.name)
      return matchesType && matchesSearch(pokemon.name, id, deferredSearch)
    })
  }, [deferredSearch, indexQuery.data, type, typeQuery.data])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, pageCount)
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)
  const detailQueries = useQueries({
    queries: visible.map((pokemon) => ({
      queryKey: ['pokemon', pokemon.name],
      queryFn: ({ signal }: { signal: AbortSignal }) => getPokemon(pokemon.name, signal),
      staleTime: Infinity,
      placeholderData: keepPreviousData,
    })),
  })

  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    if (key !== 'page') next.delete('page')
    setSearchParams(next, { replace: key === 'search' })
  }

  const searchField = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return
      event.preventDefault()
      searchField.current?.focus()
    }
    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  const loading = indexQuery.isLoading || (Boolean(type) && typeQuery.isLoading)
  const detailsLoading = detailQueries.some((query) => query.isLoading)
  const hasError = indexQuery.isError || typeQuery.isError || detailQueries.some((query) => query.isError)
  const pokemon = detailQueries.flatMap((query) => query.data ? [query.data] : [])

  return (
    <>
      <section className="terminal-hero">
        <div className="hero-copy">
          <h1>Finde dein nächstes Pokémon</h1>
          <p>Such auf Deutsch oder Englisch, vergleiche die Werte und merk dir deine Favoriten.</p>
        </div>
        <div className="hero-team">
          {[[3, 'Bisaflor'], [6, 'Glurak'], [9, 'Turtok']].map(([id, name]) => (
            <Link key={id} to={`/pokemon/${id}`}><img src={`${ARTWORK}/${id}.png`} alt={String(name)} width="475" height="475" /></Link>
          ))}
        </div>
      </section>

      <section className="database-panel" aria-labelledby="database-title">
        <div className="section-heading">
          <h2 id="database-title">Alle Pokémon</h2>
          <span className="result-count" aria-live="polite">{filtered.length === 1 ? '1 Treffer' : `${filtered.length} Treffer`}</span>
        </div>

        <div className="controls">
          <label className="search-field">
            <span className="sr-only">Pokémon suchen</span>
            <SearchIcon />
            <input ref={searchField} value={search} onChange={(event) => updateParam('search', event.target.value)} placeholder="Glurak, charizard oder 6" type="search" />
            <kbd>⌘ K</kbd>
          </label>
          <label className="type-select">
            <span>Typ</span>
            <select value={type} onChange={(event) => updateParam('type', event.target.value)}>
              <option value="">Alle Typen</option>
              {typesQuery.data?.map((item) => <option value={item.name} key={item.name}>{TYPE_LABELS[item.name] ?? item.name}</option>)}
            </select>
          </label>
        </div>

        {hasError ? (
          <div className="state-panel" role="alert"><strong>Verbindung unterbrochen</strong><p>Die Pokémon-Daten konnten nicht geladen werden.</p><button onClick={() => window.location.reload()}>Erneut versuchen</button></div>
        ) : loading ? (
          <div className="pokemon-grid" aria-busy="true" aria-label="Pokémon werden geladen">{Array.from({ length: 8 }, (_, index) => <PokemonCardSkeleton key={index} />)}</div>
        ) : filtered.length === 0 ? (
          <div className="state-panel" role="status"><strong>Nichts gefunden</strong><p>Prüfe den Namen oder entferne den aktiven Typfilter.</p><button onClick={() => setSearchParams({})}>Filter zurücksetzen</button></div>
        ) : (
          <>
            <div className={`pokemon-grid ${detailsLoading ? 'is-updating' : ''}`}>
              {pokemon.map((item) => <PokemonCard key={item.id} pokemon={item} favorite={favorites.includes(item.id)} onToggleFavorite={toggleFavorite} />)}
              {detailsLoading && pokemon.length === 0 ? Array.from({ length: 8 }, (_, index) => <PokemonCardSkeleton key={index} />) : null}
            </div>
            <nav className="pagination" aria-label="Seitennavigation">
              <button disabled={safePage <= 1} onClick={() => updateParam('page', String(safePage - 1))}>← Zurück</button>
              <span><strong>{safePage}</strong> / {pageCount}</span>
              <button disabled={safePage >= pageCount} onClick={() => updateParam('page', String(safePage + 1))}>Weiter →</button>
            </nav>
          </>
        )}
      </section>
    </>
  )
}
