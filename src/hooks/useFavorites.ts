import { useCallback, useState } from 'react'

const STORAGE_KEY = 'dexscope:favorites'

function readFavorites(): number[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    const parsed: unknown = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed.filter((id): id is number => Number.isInteger(id)) : []
  } catch {
    return []
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>(readFavorites)

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      window.dispatchEvent(new CustomEvent('dexscope:favorites', { detail: next }))
      return next
    })
  }, [])

  return { favorites, toggleFavorite, isFavorite: (id: number) => favorites.includes(id) }
}
