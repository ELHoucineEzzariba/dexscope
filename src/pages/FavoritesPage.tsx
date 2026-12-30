import { useQueries } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { getPokemon } from '../api'
import { PokemonCard, PokemonCardSkeleton } from '../components/PokemonCard'
import { HeartIcon } from '../components/Icons'
import { useFavorites } from '../hooks/useFavorites'

export function FavoritesPage() {
  const { favorites, toggleFavorite } = useFavorites()
  const queries = useQueries({ queries: favorites.map((id) => ({ queryKey: ['pokemon', String(id)], queryFn: ({ signal }: { signal: AbortSignal }) => getPokemon(id, signal), staleTime: Infinity })) })
  const pokemon = queries.flatMap((query) => query.data ? [query.data] : [])
  const loading = queries.some((query) => query.isLoading)

  return (
    <section className="favorites-page">
      <div className="page-intro">
        <h1>Deine Favoriten</h1>
        <p>Sie bleiben nur in diesem Browser gespeichert.</p>
      </div>
      {favorites.length === 0 ? (
        <div className="state-panel"><HeartIcon size={34}/><strong>Noch keine Favoriten</strong><p>Markiere Pokémon in der Liste mit dem Herz.</p><Link to="/">Pokémon entdecken</Link></div>
      ) : (
        <div className="pokemon-grid">{pokemon.map((item) => <PokemonCard key={item.id} pokemon={item} favorite onToggleFavorite={toggleFavorite}/>)}{loading ? <PokemonCardSkeleton/> : null}</div>
      )}
    </section>
  )
}
