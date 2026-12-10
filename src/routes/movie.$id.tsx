
import { createFileRoute, Link } from '@tanstack/react-router'
import { useMovieDetails } from '../hooks/useMovieDetails'
import Header from '../components/Header'
import LoadingState from '../components/LoadingState'

function MovieDetails() {
  const { id } = Route.useParams()

  const { data: movie, isLoading, isError, error } = useMovieDetails(id)

  if (isLoading) {
    return (
      <main className="min-h-screen bg-zinc-950 p-8 text-white">
        <Header />
        <LoadingState message="Carregando detalhes do filme..." />
      </main>
    )
  }

  if (isError) {
    return (
      <main className="min-h-screen bg-zinc-950 p-8 text-white">
        <Header />
        <div className="pt-24">
          <p>Erro ao carregar o filme: {error.message}</p>
          <Link to="/" className="mt-4 inline-block text-red-500">
            Voltar ao catálogo
          </Link>
        </div>
      </main>
    )
  }

  if (!movie) {
    return (
      <main className="min-h-screen bg-zinc-950 p-8 text-white">
        <Header />
        <div role="status" className="pt-24 text-center">
          Não foi possível encontrar este filme.
        </div>
      </main>
    )
  }

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <Header />

      <section className="relative min-h-[600px] overflow-hidden">
        {backdropUrl && (
          <img
            src={backdropUrl}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-zinc-950/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />

        <div className="movie-details-enter relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-10 px-5 pb-32 pt-32 sm:px-8 md:flex-row md:items-end md:pb-16">
          {posterUrl && (
            <img
              src={posterUrl}
              alt={`Pôster de ${movie.title}`}
              className="w-52 rounded-xl shadow-2xl md:w-72"
            />
          )}

          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-widest text-red-500">
              Detalhes do filme
            </span>

            <h1 className="mt-3 text-4xl font-black sm:text-5xl md:text-6xl">
              {movie.title}
            </h1>

            {movie.tagline && (
              <p className="mt-3 italic text-zinc-300">
                {movie.tagline}
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-4 text-sm text-zinc-300">
              <span>
                ★ {movie.vote_average.toFixed(1)} / 10
              </span>

              <span>
                {movie.release_date || 'Data desconhecida'}
              </span>

              <span>
                {movie.runtime
                  ? `${movie.runtime} minutos`
                  : 'Duração indisponível'}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {movie.genres.map((genre) => (
                <span
                  key={genre.id}
                  className="rounded-full border border-white/20 px-3 py-1 text-xs text-zinc-300"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            <h2 className="mt-8 text-xl font-bold">
              Sinopse
            </h2>

            <p className="mt-3 leading-7 text-zinc-300">
              {movie.overview || 'Sinopse não disponível.'}
            </p>

            <Link
              to="/"
              className="mt-8 inline-flex rounded-md bg-red-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-red-700"
            >
              Voltar ao catálogo
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export const Route = createFileRoute('/movie/$id')({
  component: MovieDetails,
})
