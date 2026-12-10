import { createFileRoute } from '@tanstack/react-router'

function MovieDetails() {
  const { id } = Route.useParams()

  return (
    <main>
      <h1>Detalhes do filme</h1>
      <p>ID do filme: {id}</p>
    </main>
  )
}

export const Route = createFileRoute('/movie/$id')({
  component: MovieDetails,
})