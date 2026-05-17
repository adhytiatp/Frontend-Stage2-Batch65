import type { ReactNode } from 'react'

export interface Movie {
  id: number
  title: string
  year: number | string
  runtime: number
  genres: string[]
  posterURL: string
  plot: string
  imdbRating: number
}

export interface AuthUser {
  name: string
  email: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface AuthContextValue {
  isAuthenticated: boolean
  token: string | null
  user: AuthUser | null
  login: (payload: LoginPayload) => void
  logout: () => void
}

export interface FavoritesContextValue {
  favorites: Movie[]
  isFavorite: (movieId: number) => boolean
  toggleFavorite: (movie: Movie) => void
}

export interface ChildrenProps {
  children: ReactNode
}
