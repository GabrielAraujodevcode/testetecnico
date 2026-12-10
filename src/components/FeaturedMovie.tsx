import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import type { Movie } from '../types/movie'

interface FeaturedMovieProps {
  movies: Movie[]
}

function FeaturedMovie({ movies }: FeaturedMovieProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (movies.length < 2) return

    const timer = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % movies.length)
    }, 10000)

    return () => window.clearInterval(timer)
  }, [activeIndex, movies.length])

  if (movies.length === 0) return null

  const currentIndex = activeIndex % movies.length
  const movie = movies[currentIndex]
  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null
  const releaseYear = movie.release_date?.split('-')[0] || 'Ano desconhecido'

  return (
    <section
      aria-label="Filmes em destaque"
      aria-roledescription="carrossel"
      className="relative flex min-h-[620px] items-end overflow-hidden bg-gradient-to-br from-zinc-800 via-zinc-900 to-black sm:min-h-[660px] lg:min-h-[720px]"
    >
      {backdropUrl && (
        <img
          key={movie.id}
          src={backdropUrl}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="featured-backdrop absolute inset-0 h-full w-full object-cover object-[58%_center]"
        />
      )}

      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/75 to-zinc-950/25" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-zinc-950/25" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-transparent" />

      <div className="featured-content relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-36 sm:px-8 sm:pb-20 md:pb-24">
        <div className="max-w-2xl">
          <div key={movie.id} className="featured-slide">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-black/35 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-red-300">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" aria-hidden="true" />
              Filme da vez
            </span>

            <h1 className="max-w-xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
              {movie.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                <span aria-hidden="true">★</span>
                <span>{movie.vote_average.toFixed(1)}</span>
                <span className="font-normal text-zinc-400">/ 10</span>
              </span>
              <span className="text-zinc-300">{releaseYear}</span>
            </div>

            <p className="mt-5 max-w-xl text-sm leading-6 text-zinc-200 sm:text-base sm:leading-7">
              {movie.overview || 'Conheça este filme e descubra mais detalhes.'}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/movie/$id"
              params={{ id: String(movie.id) }}
              className="group inline-flex min-h-12 items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-bold text-white transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-red-500 hover:shadow-lg hover:shadow-red-950/40 active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
            >
              Ver detalhes
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>

          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedMovie
