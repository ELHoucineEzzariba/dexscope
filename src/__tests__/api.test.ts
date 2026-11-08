import { afterEach, describe, expect, it, vi } from 'vitest'
import { getIdFromUrl, getPokemon, getPokemonNamesByType, getPokemonSpecies, getPokemonTypes } from '../api'

function mockFetch(body: unknown, status = 200) {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('getIdFromUrl', () => {
  it('reads the id from PokéAPI resource urls with and without trailing slash', () => {
    expect(getIdFromUrl('https://pokeapi.co/api/v2/pokemon/25/')).toBe(25)
    expect(getIdFromUrl('https://pokeapi.co/api/v2/pokemon/151')).toBe(151)
  })
})

describe('getPokemon', () => {
  it('maps the raw API response to the app model', async () => {
    const fetchMock = mockFetch({
      id: 25,
      name: 'pikachu',
      height: 4,
      weight: 60,
      abilities: [{ ability: { name: 'static', url: '' } }],
      types: [{ type: { name: 'electric', url: '' } }],
      stats: [{ base_stat: 35, stat: { name: 'hp', url: '' } }],
      sprites: { front_default: 'sprite.png', other: { 'official-artwork': { front_default: 'art.png' } } },
    })

    const pokemon = await getPokemon(25)

    expect(fetchMock).toHaveBeenCalledWith('https://pokeapi.co/api/v2/pokemon/25', { signal: undefined })
    expect(pokemon).toEqual({
      id: 25,
      name: 'pikachu',
      image: 'sprite.png',
      artwork: 'art.png',
      types: ['electric'],
      height: 0.4,
      weight: 6,
      abilities: ['static'],
      stats: [{ name: 'hp', value: 35 }],
    })
  })

  it('falls back to the default sprite when no artwork exists', async () => {
    mockFetch({
      id: 1, name: 'bulbasaur', height: 7, weight: 69, abilities: [], types: [], stats: [],
      sprites: { front_default: 'sprite.png' },
    })
    expect((await getPokemon(1)).artwork).toBe('sprite.png')
  })

  it('throws "not-found" on 404 and "api-error" on other failures', async () => {
    mockFetch({}, 404)
    await expect(getPokemon('missingno')).rejects.toThrow('not-found')
    mockFetch({}, 500)
    await expect(getPokemon(1)).rejects.toThrow('api-error')
  })
})

describe('getPokemonSpecies', () => {
  it('prefers the German description and strips control characters', async () => {
    mockFetch({
      flavor_text_entries: [
        { flavor_text: 'English text', language: { name: 'en', url: '' } },
        { flavor_text: 'Deutscher\nText\fhier', language: { name: 'de', url: '' } },
      ],
      genera: [{ genus: 'Maus-Pokémon', language: { name: 'de', url: '' } }],
    })
    expect(await getPokemonSpecies(25)).toEqual({ description: 'Deutscher Text hier', genus: 'Maus-Pokémon' })
  })

  it('falls back to English and to defaults', async () => {
    mockFetch({ flavor_text_entries: [{ flavor_text: 'English text', language: { name: 'en', url: '' } }], genera: [] })
    expect(await getPokemonSpecies(25)).toEqual({ description: 'English text', genus: 'Pokémon' })

    mockFetch({ flavor_text_entries: [], genera: [] })
    expect((await getPokemonSpecies(25)).description).toBe('Keine Beschreibung verfügbar.')
  })
})

describe('type helpers', () => {
  it('filters out pseudo types', async () => {
    mockFetch({ results: [{ name: 'fire', url: '' }, { name: 'unknown', url: '' }, { name: 'shadow', url: '' }, { name: 'stellar', url: '' }] })
    expect(await getPokemonTypes()).toEqual([{ name: 'fire', url: '' }])
  })

  it('returns null without a type and a name set otherwise', async () => {
    expect(await getPokemonNamesByType('')).toBeNull()
    mockFetch({ pokemon: [{ pokemon: { name: 'charmander', url: '' } }, { pokemon: { name: 'vulpix', url: '' } }] })
    expect(await getPokemonNamesByType('fire')).toEqual(new Set(['charmander', 'vulpix']))
  })
})
