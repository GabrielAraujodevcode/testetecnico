
import { createFileRoute } from '@tanstack/react-router'
import { usePopularMovies } from '../hooks/usePopularMovies'

import Header from '../components/Header'
import FeaturedMovie from '../components/FeaturedMovie'
import MovieGrid from '../components/MovieGrid'

function Home() {
  const { data, isLoading, isError, error } = usePopularMovies()

  if (isLoading) {
    return (
      <main className="min-h-screen bg-zinc-950 p-6 text-white">
        Carregando filmes...
      </main>
    )
  }

  if (isError) {
    return (
      <main className="min-h-screen bg-zinc-950 p-6 text-white">
        Erro ao carregar filmes: {error.message}
      </main>
    )
  }

  const featuredMovie = data.results[0]
  const otherMovies = data.results.slice(1)

  return (
    <main className="min-h-screen bg-zinc-950 text-white">

      <Header />

      {featuredMovie && (
        <FeaturedMovie movie={featuredMovie} />
      )}

      <section
        id="populares"
        className="mx-auto max-w-7xl px-5 py-12 sm:px-8"
      >
        <div className="mb-8">
          <h2 className="text-2xl font-bold">
            Filmes populares
          </h2>

          <p className="mt-2 text-sm text-zinc-400">
            Descubra os filmes mais populares do momento.
          </p>
        </div>

        <MovieGrid movies={otherMovies} />
      </section>

    </main>
  )
}

export const Route = createFileRoute('/')({
  component: Home,
})
