export interface NamedResource {
  name: string
  url: string
}

export interface PokemonIndexResponse {
  count: number
  results: NamedResource[]
}

export interface PokemonStat {
  name: string
  value: number
}

export interface PokemonDetails {
  id: number
  name: string
  image: string
  artwork: string
  types: string[]
  height: number
  weight: number
  abilities: string[]
  stats: PokemonStat[]
}

export interface PokemonSpecies {
  description: string
  genus: string
}

export interface PokemonTypeResponse {
  pokemon: Array<{ pokemon: NamedResource }>
}
