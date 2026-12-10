
import { Link } from '@tanstack/react-router'
import type { Movie } from '../types/movie'

interface FeaturedMovieProps {
  movie: Movie
}

function FeaturedMovie({ movie }: FeaturedMovieProps) {
  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null

  return (
    <section className="relative flex min-h-[580px] items-end overflow-hidden bg-zinc-900 md:min-h-[680px]">

      {backdropUrl && (
        <img
          src={backdropUrl}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/70 to-transparent" />

      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-40 sm:px-8">

        <span className="mb-4 inline-block rounded bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Destaque
        </span>

        <h1 className="max-w-2xl text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl">
          {movie.title}
        </h1>

        <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-300 sm:text-base">
          {movie.overview || 'Conheça este filme e descubra mais detalhes.'}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">

          <span className="text-sm font-semibold text-yellow-400">
            ★ {movie.vote_average.toFixed(1)}
          </span>

          <span className="text-sm text-zinc-300">
            {movie.release_date?.split('-')[0] || 'Ano desconhecido'}
          </span>

        </div>

        <Link
          to="/movie/$id"
          params={{ id: String(movie.id) }}
          className="mt-8 inline-flex items-center rounded-md bg-red-600 px-7 py-3 font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-red-700"
        >
          Ver detalhes
        </Link>

      </div>
    </section>
  )
}

export default FeaturedMovie
