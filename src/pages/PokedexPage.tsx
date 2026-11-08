import { useDeferredValue, useMemo } from 'react'
import { keepPreviousData, useQueries, useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { getIdFromUrl, getPokemon, getPokemonIndex, getPokemonNamesByType, getPokemonTypes } from '../api'
import { PokemonCard, PokemonCardSkeleton } from '../components/PokemonCard'
import { SearchIcon } from '../components/Icons'
import { useFavorites } from '../hooks/useFavorites'
import { TYPE_LABELS } from '../utils'

const PAGE_SIZE = 24

export function PokedexPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('search') ?? ''
  const type = searchParams.get('type') ?? ''
  const page = Math.max(1, Number(searchParams.get('page') ?? 1) || 1)
  const deferredSearch = useDeferredValue(search.trim().toLowerCase())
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
      const matchesSearch = !deferredSearch || pokemon.name.includes(deferredSearch) || String(id) === deferredSearch
      const matchesType = !type || typeQuery.data?.has(pokemon.name)
      return matchesSearch && matchesType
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
    setSearchParams(next)
  }

  const loading = indexQuery.isLoading || (Boolean(type) && typeQuery.isLoading)
  const detailsLoading = detailQueries.some((query) => query.isLoading)
  const hasError = indexQuery.isError || typeQuery.isError || detailQueries.some((query) => query.isError)
  const pokemon = detailQueries.flatMap((query) => query.data ? [query.data] : [])

  return (
    <>
      <section className="terminal-hero">
        <div className="hero-copy">
          <span className="eyebrow"><i/> LIVE DATABASE // NATIONAL DEX</span>
          <h1>Finde dein<br/><em>nächstes Pokémon.</em></h1>
          <p>Durchsuche Arten, analysiere Basiswerte und baue deine persönliche Feldsammlung auf.</p>
        </div>
        <div className="hero-instrument" aria-hidden="true">
          <div className="radar"><span/><span/><span/><i/></div>
          <div className="instrument-meta"><span>SCAN RANGE</span><strong>∞</strong><span>STATUS</span><strong>ONLINE</strong></div>
        </div>
      </section>

      <section className="database-panel" aria-labelledby="database-title">
        <div className="section-heading">
          <div><span className="section-index">01</span><h2 id="database-title">Pokémon-Datenbank</h2></div>
          <span className="result-count" aria-live="polite">{filtered.length} Datensätze</span>
        </div>

        <div className="controls">
          <label className="search-field">
            <span className="sr-only">Pokémon suchen</span>
            <SearchIcon />
            <input value={search} onChange={(event) => updateParam('search', event.target.value)} placeholder="Name oder Nummer eingeben" type="search" />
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
          <div className="state-panel" role="status"><strong>Kein Signal gefunden</strong><p>Prüfe den Namen oder entferne den aktiven Typfilter.</p><button onClick={() => setSearchParams({})}>Filter zurücksetzen</button></div>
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
