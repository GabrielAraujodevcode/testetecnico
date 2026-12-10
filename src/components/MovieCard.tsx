
import { Link } from '@tanstack/react-router'
import type { Movie } from '../types/movie'

interface MovieCardProps {
  movie: Movie
}

function MovieCard({ movie }: MovieCardProps) {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null

  const releaseYear = movie.release_date
    ? movie.release_date.split('-')[0]
    : 'Ano desconhecido'

  return (
    <Link
      to="/movie/$id"
      params={{ id: String(movie.id) }}
      className="group block min-w-0"
    >
      <article>
        <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-zinc-900">
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={`Pôster do filme ${movie.title}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-4 text-center text-sm text-zinc-500">
              Imagem indisponível
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <span className="rounded bg-red-600 px-2 py-1 text-xs font-bold text-white">
              TMDb
            </span>

            <span className="text-sm font-semibold text-white">
              ★ {movie.vote_average.toFixed(1)}
            </span>
          </div>
        </div>

        <div className="mt-3">
          <h3 className="truncate text-sm font-semibold text-white transition-colors group-hover:text-red-500">
            {movie.title}
          </h3>

          <p className="mt-1 text-xs text-zinc-500">
            {releaseYear}
          </p>
        </div>
      </article>
    </Link>
  )
}

export default MovieCard
