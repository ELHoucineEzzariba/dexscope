import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { getPokemon, getPokemonSpecies } from '../api'
import { ArrowIcon, HeartIcon } from '../components/Icons'
import { useFavorites } from '../hooks/useFavorites'
import { formatName, formatPokemonId, STAT_LABELS, TYPE_LABELS } from '../utils'

export function PokemonDetailPage() {
  const { id = '' } = useParams()
  const pokemonQuery = useQuery({ queryKey: ['pokemon', id], queryFn: ({ signal }) => getPokemon(id, signal), staleTime: Infinity })
  const speciesQuery = useQuery({ queryKey: ['species', id], queryFn: ({ signal }) => getPokemonSpecies(id, signal), staleTime: Infinity })
  const { isFavorite, toggleFavorite } = useFavorites()

  if (pokemonQuery.isLoading) return <div className="detail-loading" aria-busy="true"><div className="scanner-loader"/><p>Datensatz wird entschlüsselt …</p></div>
  if (pokemonQuery.isError || !pokemonQuery.data) return <div className="state-panel detail-error" role="alert"><strong>Datensatz nicht gefunden</strong><p>Dieses Pokémon existiert nicht oder die Verbindung wurde unterbrochen.</p><Link to="/">Zurück zum Pokédex</Link></div>

  const pokemon = pokemonQuery.data
  const favorite = isFavorite(pokemon.id)

  return (
    <article className="detail-page" style={{ '--type': `var(--type-${pokemon.types[0]}, #7b8799)` } as React.CSSProperties}>
      <div className="detail-toolbar">
        <Link to="/"><ArrowIcon/> Zurück zur Datenbank</Link>
        <button className={`favorite-cta ${favorite ? 'is-favorite' : ''}`} onClick={() => toggleFavorite(pokemon.id)} aria-pressed={favorite}><HeartIcon/>{favorite ? 'Gespeichert' : 'Favorit'}</button>
      </div>

      <div className="detail-grid">
        <section className="specimen-stage" aria-label={`Abbildung von ${formatName(pokemon.name)}`}>
          <div className="stage-coordinates"><span>X 04.82</span><span>Y 11.07</span></div>
          <div className="scan-line" aria-hidden="true" />
          <div className="target-ring" aria-hidden="true" />
          <img src={pokemon.artwork} alt={formatName(pokemon.name)} width="480" height="480" />
          <span className="specimen-status"><i/> SPECIMEN LOCKED</span>
        </section>

        <section className="detail-data">
          <span className="pokemon-number">{formatPokemonId(pokemon.id)}</span>
          <h1>{formatName(pokemon.name)}</h1>
          <p className="genus">{speciesQuery.data?.genus ?? 'Pokémon'}</p>
          <div className="type-list">{pokemon.types.map((type) => <span className={`type-badge type-${type}`} key={type}>{TYPE_LABELS[type] ?? type}</span>)}</div>
          <p className="description">{speciesQuery.data?.description ?? 'Beschreibung wird geladen …'}</p>

          <div className="facts-grid">
            <div><span>Größe</span><strong>{pokemon.height.toFixed(1)} m</strong></div>
            <div><span>Gewicht</span><strong>{pokemon.weight.toFixed(1)} kg</strong></div>
            <div><span>Fähigkeiten</span><strong>{pokemon.abilities.map(formatName).join(', ')}</strong></div>
          </div>

          <div className="stats" aria-label="Basiswerte">
            <div className="stats-heading"><h2>Basiswerte</h2><span>MAX 255</span></div>
            {pokemon.stats.map((stat) => (
              <div className="stat-row" key={stat.name}>
                <span>{STAT_LABELS[stat.name] ?? stat.name}</span>
                <div className="stat-track"><i style={{ '--value': `${Math.min(100, stat.value / 2.55)}%` } as React.CSSProperties}/></div>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
        </section>
      </div>
    </article>
  )
}
