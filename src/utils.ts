import namen from './data/deutsche-namen.json'

const DEUTSCH = namen as Record<string, string>

export const TYPE_LABELS: Record<string, string> = {
  normal: 'Normal', fire: 'Feuer', water: 'Wasser', electric: 'Elektro', grass: 'Pflanze',
  ice: 'Eis', fighting: 'Kampf', poison: 'Gift', ground: 'Boden', flying: 'Flug',
  psychic: 'Psycho', bug: 'Käfer', rock: 'Gestein', ghost: 'Geist', dragon: 'Drache',
  dark: 'Unlicht', steel: 'Stahl', fairy: 'Fee',
}

export const STAT_LABELS: Record<string, string> = {
  hp: 'KP', attack: 'Angriff', defense: 'Verteidigung',
  'special-attack': 'Sp.-Angriff', 'special-defense': 'Sp.-Vert.', speed: 'Initiative',
}

export function formatPokemonId(id: number) {
  return `#${String(id).padStart(4, '0')}`
}

export function formatName(name: string) {
  return name.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ')
}

const ZUSAETZE: Record<string, string> = {
  mega: 'Mega', gmax: 'Gigadynamax', alola: 'Alola', galar: 'Galar', hisui: 'Hisui', paldea: 'Paldea',
}

/** Formen heißen in der API „charizard-mega-x“. Vorn steht die Art, danach die Form. */
export function germanName(name: string) {
  const parts = name.split('-')
  for (let length = parts.length; length > 0; length--) {
    const german = DEUTSCH[parts.slice(0, length).join('-')]
    if (!german) continue
    const form = parts.slice(length).map((part) => ZUSAETZE[part] ?? formatName(part)).join(' ')
    return form ? `${german} (${form})` : german
  }
  return formatName(name)
}

/** Findet deutsche und englische Namen sowie die Nummer. */
export function matchesSearch(name: string, id: number, search: string) {
  const query = search.trim().toLowerCase().replace(/^#?0*(?=\d)/, '')
  return !query || name.includes(query.replace(/\s+/g, '-')) || germanName(name).toLowerCase().includes(query) || String(id) === query
}
