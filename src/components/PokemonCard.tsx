import { Link } from 'react-router-dom'
import { HeartIcon } from './Icons'
import type { PokemonDetails } from '../types'
import { formatPokemonId, germanName, TYPE_LABELS } from '../utils'

interface PokemonCardProps {
  pokemon: PokemonDetails
  favorite: boolean
  onToggleFavorite: (id: number) => void
}

export function PokemonCard({ pokemon, favorite, onToggleFavorite }: PokemonCardProps) {
  return (
    <article className="pokemon-card" style={{ '--type': `var(--type-${pokemon.types[0]}, #7b8799)` } as React.CSSProperties}>
      <div className="card-topline">
        <span className="pokemon-number">{formatPokemonId(pokemon.id)}</span>
        <button
          className={`favorite-button ${favorite ? 'is-favorite' : ''}`}
          type="button"
          aria-label={`${germanName(pokemon.name)} ${favorite ? 'aus Favoriten entfernen' : 'zu Favoriten hinzufügen'}`}
          aria-pressed={favorite}
          onClick={() => onToggleFavorite(pokemon.id)}
        >
          <HeartIcon />
        </button>
      </div>
      <Link className="pokemon-card-link" to={`/pokemon/${pokemon.id}`}>
        <div className="pokemon-image-wrap">
          <img src={pokemon.artwork} alt={germanName(pokemon.name)} loading="lazy" width="190" height="190" />
        </div>
        <div className="card-content">
          <h2>{germanName(pokemon.name)}</h2>
          <div className="type-list" aria-label="Pokémon-Typen">
            {pokemon.types.map((type) => <span className={`type-badge type-${type}`} key={type}>{TYPE_LABELS[type] ?? type}</span>)}
          </div>
        </div>
      </Link>
    </article>
  )
}

export function PokemonCardSkeleton() {
  return <div className="pokemon-card skeleton-card" aria-hidden="true"><span/><div/><span/><span/></div>
}
