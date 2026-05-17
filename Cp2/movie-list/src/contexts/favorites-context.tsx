import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { ChildrenProps, FavoritesContextValue, Movie } from '../types'

const FavoritesContext = createContext<FavoritesContextValue | null>(null)
const FAVORITES_KEY = 'movie-list-favorites'

export function FavoritesProvider({ children }: ChildrenProps) {
  const [favorites, setFavorites] = useState<Movie[]>(() => {
    const rawFavorites = localStorage.getItem(FAVORITES_KEY)
    return rawFavorites ? (JSON.parse(rawFavorites) as Movie[]) : []
  })

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
  }, [favorites])

  const value = useMemo(
    () => ({
      favorites,
      isFavorite: (movieId: number) =>
        favorites.some((movie) => movie.id === movieId),
      toggleFavorite: (movie: Movie) => {
        setFavorites((currentFavorites) => {
          const exists = currentFavorites.some((item) => item.id === movie.id)

          if (exists) {
            return currentFavorites.filter((item) => item.id !== movie.id)
          }

          return [...currentFavorites, movie]
        })
      },
    }),
    [favorites],
  )

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)

  if (!context) {
    throw new Error('useFavorites must be used inside FavoritesProvider')
  }

  return context
}
