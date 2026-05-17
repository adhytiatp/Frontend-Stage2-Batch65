import { Heart, Star } from 'lucide-react'
import { useFavorites } from '../contexts/favorites-context'
import type { Movie } from '../types'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Card, CardContent, CardFooter } from './ui/card'

interface MovieCardProps {
  movie: Movie
}

export function MovieCard({ movie }: MovieCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(movie.id)

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-26px_rgba(28,25,23,0.35)]">
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={movie.posterURL}
          alt={movie.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/90 to-transparent p-4 text-white">
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
              {movie.year}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-stone-950">
              <Star className="h-3.5 w-3.5 fill-current" />
              {Number(movie.imdbRating).toFixed(1)}
            </span>
          </div>
          <h3 className="font-heading text-xl font-semibold leading-tight">
            {movie.title}
          </h3>
        </div>
      </div>

      <CardContent className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-wrap gap-2">
          {movie.genres.slice(0, 3).map((genre) => (
            <Badge key={genre}>{genre}</Badge>
          ))}
        </div>

        <p className="line-clamp-4 text-sm leading-6 text-stone-600">
          {movie.plot}
        </p>
      </CardContent>

      <CardFooter className="mt-auto flex items-center justify-between gap-3 p-5 pt-0">
        <div className="text-sm text-stone-500">{movie.runtime} min</div>
        <Button
          variant={favorite ? 'default' : 'outline'}
          onClick={() => toggleFavorite(movie)}
        >
          <Heart className={`mr-2 h-4 w-4 ${favorite ? 'fill-current' : ''}`} />
          {favorite ? 'Saved' : 'Add Favorite'}
        </Button>
      </CardFooter>
    </Card>
  )
}
