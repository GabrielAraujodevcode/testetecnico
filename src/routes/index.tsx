
import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

import { usePopularMovies } from '../hooks/usePopularMovies'
import { useDebounce } from '../hooks/useDebounce'

import Header from '../components/Header'
import FeaturedMovie from '../components/FeaturedMovie'
import LoadingState from '../components/LoadingState'
import MovieGrid from '../components/MovieGrid'
import SearchBar from '../components/SearchBar'

function Home() {
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 300)

  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = usePopularMovies()

  if (isLoading) {
    return (
      <main className="min-h-screen bg-zinc-950 p-6 text-white">
        <LoadingState message="Carregando filmes..." />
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

  if (!data) {
    return (
      <main className="min-h-screen bg-zinc-950 p-6 text-white">
        <p role="status" className="pt-24 text-center">Nenhum filme disponível no momento.</p>
      </main>
    )
  }

  const allMovies = data.pages.flatMap((page) => page.results)

  const featuredMovies = allMovies.slice(0, 4)
  const otherMovies = allMovies.slice(featuredMovies.length)

  const filteredMovies = otherMovies.filter((movie) =>
    movie.title.toLowerCase().includes(debouncedSearch.toLowerCase())
  )

  return (
    <main id="inicio" className="min-h-screen bg-zinc-950 text-white">
      <Header />

      {featuredMovies.length > 0 && (
        <FeaturedMovie movies={featuredMovies} />
      )}

    <section
  id="populares"
  className="popular-section-enter mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-8 md:pb-12"
>
        <div className="mb-8">
          <h2 className="text-2xl font-bold">
            Filmes populares
          </h2>

          <p className="mt-2 text-sm text-zinc-400">
            Descubra os filmes mais populares do momento.
          </p>
        </div>

        <div id="pesquisa" className="mb-8 scroll-mt-24">
  <SearchBar
    value={search}
    onChange={setSearch}
  />
</div>
        {filteredMovies.length > 0 ? (
          <MovieGrid movies={filteredMovies} />
        ) : (
          <div className="py-16 text-center">
            <h3 className="text-xl font-semibold text-white">
              Nenhum filme encontrado
            </h3>

            <p className="mt-2 text-sm text-zinc-400">
              Tente pesquisar por outro título.
            </p>
          </div>
        )}

        <div id="carregar-mais" className="mt-12 flex scroll-mt-24 flex-col items-center gap-4">
          {!search && (
            <>
            {hasNextPage ? (
              <button
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
                className="rounded-lg bg-red-600 px-8 py-3 font-semibold text-white transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-red-500 hover:shadow-lg hover:shadow-red-950/40 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
              >
                {isFetchingNextPage
                  ? 'Carregando filmes...'
                  : 'Carregar mais filmes'}
              </button>
            ) : (
              <p className="text-sm text-zinc-500">
                Você chegou ao final dos filmes disponíveis.
              </p>
            )}
            </>
          )}
        </div>

        {isFetchNextPageError && (
          <p className="mt-4 text-center text-sm text-red-400">
            Não foi possível carregar mais filmes. Tente novamente.
          </p>
        )}
      </section>
    </main>
  )
}

export const Route = createFileRoute('/')({
  component: Home,
})
