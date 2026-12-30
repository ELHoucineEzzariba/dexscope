import { describe, expect, it } from 'vitest'
import { formatName, formatPokemonId, germanName, matchesSearch, TYPE_LABELS } from '../utils'

describe('formatPokemonId', () => {
  it('pads ids to four digits', () => {
    expect(formatPokemonId(1)).toBe('#0001')
    expect(formatPokemonId(25)).toBe('#0025')
  })

  it('keeps ids with four or more digits unchanged', () => {
    expect(formatPokemonId(1025)).toBe('#1025')
    expect(formatPokemonId(10001)).toBe('#10001')
  })
})

describe('formatName', () => {
  it('capitalises single names', () => {
    expect(formatName('pikachu')).toBe('Pikachu')
  })

  it('splits hyphenated API names into words', () => {
    expect(formatName('mr-mime')).toBe('Mr Mime')
    expect(formatName('tapu-koko')).toBe('Tapu Koko')
  })
})

describe('TYPE_LABELS', () => {
  it('has a German label for all 18 types', () => {
    expect(Object.keys(TYPE_LABELS)).toHaveLength(18)
    expect(TYPE_LABELS.fire).toBe('Feuer')
  })
})

describe('germanName', () => {
  it('translates species and keeps the form', () => {
    expect(germanName('charizard')).toBe('Glurak')
    expect(germanName('charizard-mega-x')).toBe('Glurak (Mega X)')
    expect(germanName('mr-mime')).toBe('Pantimos')
  })

  it('falls back to the API name for unknown species', () => {
    expect(germanName('new-monster')).toBe('New Monster')
  })
})

describe('matchesSearch', () => {
  it('finds a Pokémon by German name, English name and number', () => {
    for (const search of ['Glurak', 'glu', 'charizard', '6', '#0006', ' GLURAK ']) {
      expect(matchesSearch('charizard', 6, search)).toBe(true)
    }
  })

  it('does not match partial numbers or other names', () => {
    expect(matchesSearch('charizard', 6, '60')).toBe(false)
    expect(matchesSearch('charizard', 6, 'Bisasam')).toBe(false)
  })
})
