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
      aria-label={`${movie.title}, ${releaseYear}, avaliação ${movie.vote_average.toFixed(1)} de 10`}
      className="group block min-w-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
    >
      <article className="movie-card-enter h-full transition-[transform,box-shadow] duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-black/30 motion-reduce:transition-none">
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-zinc-900 ring-1 ring-white/5 transition-[transform,box-shadow,ring-color] duration-300 group-hover:ring-2 group-hover:ring-red-500/65 group-hover:shadow-lg group-hover:shadow-red-950/20 motion-reduce:transition-none">
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={`Pôster de ${movie.title}`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045] motion-reduce:transition-none"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-950 p-4 text-center text-sm text-zinc-400">
              Pôster indisponível
            </div>
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-black/10 opacity-80 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
          />

          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-2.5 py-1.5 text-xs font-semibold text-white shadow-sm backdrop-blur-sm">
            <span className="text-amber-300" aria-hidden="true">★</span>
            {movie.vote_average.toFixed(1)}
          </span>
        </div>

        <div className="px-0.5 pb-1 pt-3">
          <h3 className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-zinc-100 transition-colors duration-200 group-hover:text-white sm:text-base motion-reduce:transition-none">
            {movie.title}
          </h3>
          <p className="mt-1.5 text-xs text-zinc-500 sm:text-sm">
            {releaseYear}
          </p>
        </div>
      </article>
    </Link>
  )
}

export default MovieCard
