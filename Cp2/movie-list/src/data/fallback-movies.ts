import type { Movie } from '../types'

export const fallbackMovies: Movie[] = [
  {
    id: 101,
    title: 'The Silent Planet',
    year: 2023,
    runtime: 118,
    genres: ['Sci-Fi', 'Adventure'],
    posterURL:
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
    plot:
      'A rescue crew travels beyond Saturn and uncovers a signal that should not exist.',
    imdbRating: 7.8,
  },
  {
    id: 102,
    title: 'Midnight Heist',
    year: 2022,
    runtime: 109,
    genres: ['Action', 'Thriller'],
    posterURL:
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80',
    plot:
      'A retired getaway driver is pulled into one last impossible robbery in Jakarta.',
    imdbRating: 7.2,
  },
  {
    id: 103,
    title: 'Canvas of Rain',
    year: 2024,
    runtime: 101,
    genres: ['Drama', 'Romance'],
    posterURL:
      'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=800&q=80',
    plot:
      'Two artists rebuild their careers and trust after an unexpected reunion.',
    imdbRating: 8.1,
  },
  {
    id: 104,
    title: 'Ghost Signal',
    year: 2021,
    runtime: 95,
    genres: ['Horror', 'Mystery'],
    posterURL:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
    plot:
      'A late-night radio host starts receiving calls from a listener who died years ago.',
    imdbRating: 6.9,
  },
  {
    id: 105,
    title: 'Kingdom of Dust',
    year: 2020,
    runtime: 132,
    genres: ['Fantasy', 'Adventure'],
    posterURL:
      'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=800&q=80',
    plot:
      'A young mapmaker crosses a cursed desert to recover a vanished city.',
    imdbRating: 7.5,
  },
  {
    id: 106,
    title: 'Laugh Track',
    year: 2024,
    runtime: 98,
    genres: ['Comedy'],
    posterURL:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
    plot:
      'A struggling stand-up comic accidentally becomes the face of a political campaign.',
    imdbRating: 7.1,
  },
]
