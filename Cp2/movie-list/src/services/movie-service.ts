import { fallbackMovies } from '../data/fallback-movies'
import type { Movie } from '../types'

const MOVIE_API_URL = 'https://api.sampleapis.com/movies/action-adventure'

interface RawMovie {
  id?: number
  title?: string
  year?: number | string
  runtime?: number
  genres?: string[]
  posterURL?: string
  posterUrl?: string
  plot?: string
  imdbRating?: number
  rating?: number
}

function normalizeMovie(movie: RawMovie, index: number): Movie {
  return {
    id: movie.id ?? index + 1,
    title: movie.title ?? 'Untitled Movie',
    year: movie.year ?? 'N/A',
    runtime: movie.runtime ?? 0,
    genres: Array.isArray(movie.genres) ? movie.genres : ['Movie'],
    posterURL:
      movie.posterURL ||
      movie.posterUrl ||
      'https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?auto=format&fit=crop&w=800&q=80',
    plot: movie.plot ?? 'No synopsis available for this title yet.',
    imdbRating: movie.imdbRating ?? movie.rating ?? 0,
  }
}

export async function getMovies(signal?: AbortSignal): Promise<Movie[]> {
  try {
    const response = await fetch(MOVIE_API_URL, { signal })

    if (!response.ok) {
      throw new Error(`Failed to fetch movies: ${response.status}`)
    }

    const data = await response.json()
    return (data as RawMovie[]).slice(0, 12).map(normalizeMovie)
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw error
    }

    return fallbackMovies.map(normalizeMovie)
  }
}
