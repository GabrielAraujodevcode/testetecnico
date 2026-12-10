import { createFileRoute } from '@tanstack/react-router'
import { usePopularMovies } from '../hooks/usePopularMovies'

function Home() {
  const { data, isLoading, isError, error } = usePopularMovies()

  if (isLoading) {
    return <p>Carregando filmes...</p>
  }

  if (isError) {
    return <p>Erro: {error.message}</p>
  }

  return (
    <section>
      <h1>Filmes populares</h1>

      <p>Total de filmes: {data.total_results}</p>

      <div>
        {data.results.map((movie) => (
          <article key={movie.id}>
            <h2>{movie.title}</h2>
            <p>{movie.overview}</p>
            <p>Avaliação: {movie.vote_average}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export const Route = createFileRoute('/')({
  component: Home,
})