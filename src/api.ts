import type {
  NamedResource,
  PokemonDetails,
  PokemonIndexResponse,
  PokemonSpecies,
  PokemonTypeResponse,
} from './types'

const API_URL = 'https://pokeapi.co/api/v2'

interface RawPokemon {
  id: number
  name: string
  height: number
  weight: number
  abilities: Array<{ ability: NamedResource }>
  types: Array<{ type: NamedResource }>
  stats: Array<{ base_stat: number; stat: NamedResource }>
  sprites: {
    front_default: string | null
    other?: {
      'official-artwork'?: { front_default: string | null }
    }
  }
}

interface RawSpecies {
  flavor_text_entries: Array<{ flavor_text: string; language: NamedResource }>
  genera: Array<{ genus: string; language: NamedResource }>
}

async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, { signal })
  if (!response.ok) {
    throw new Error(response.status === 404 ? 'not-found' : 'api-error')
  }
  return response.json() as Promise<T>
}

export async function getPokemonIndex(signal?: AbortSignal) {
  return getJson<PokemonIndexResponse>('/pokemon?limit=2000&offset=0', signal)
}

export async function getPokemonTypes(signal?: AbortSignal) {
  const response = await getJson<PokemonIndexResponse>('/type?limit=30', signal)
  return response.results.filter((type) => !['unknown', 'shadow', 'stellar'].includes(type.name))
}

export async function getPokemonNamesByType(type: string, signal?: AbortSignal) {
  if (!type) return null
  const response = await getJson<PokemonTypeResponse>(`/type/${type}`, signal)
  return new Set(response.pokemon.map((entry) => entry.pokemon.name))
}

export async function getPokemon(idOrName: string | number, signal?: AbortSignal): Promise<PokemonDetails> {
  const data = await getJson<RawPokemon>(`/pokemon/${idOrName}`, signal)
  const artwork = data.sprites.other?.['official-artwork']?.front_default

  return {
    id: data.id,
    name: data.name,
    image: data.sprites.front_default ?? '',
    artwork: artwork ?? data.sprites.front_default ?? '',
    types: data.types.map((entry) => entry.type.name),
    height: data.height / 10,
    weight: data.weight / 10,
    abilities: data.abilities.map((entry) => entry.ability.name),
    stats: data.stats.map((entry) => ({ name: entry.stat.name, value: entry.base_stat })),
  }
}

export async function getPokemonSpecies(idOrName: string | number, signal?: AbortSignal): Promise<PokemonSpecies> {
  const data = await getJson<RawSpecies>(`/pokemon-species/${idOrName}`, signal)
  const germanDescription = data.flavor_text_entries.find((entry) => entry.language.name === 'de')
  const englishDescription = data.flavor_text_entries.find((entry) => entry.language.name === 'en')
  const germanGenus = data.genera.find((entry) => entry.language.name === 'de')

  return {
    description: (germanDescription ?? englishDescription)?.flavor_text.replace(/[\n\f]/g, ' ') ?? 'Keine Beschreibung verfügbar.',
    genus: germanGenus?.genus ?? 'Pokémon',
  }
}

export function getIdFromUrl(url: string) {
  const parts = url.split('/').filter(Boolean)
  return Number(parts.at(-1))
}
