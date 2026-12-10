
import type { MovieDetails, MoviesResponse } from '../types/movie'

const API_URL = 'https://api.themoviedb.org/3'

const ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN


export async function getPopularMovies(
  page: number = 1
): Promise<MoviesResponse> {
  const response = await fetch(
    `${API_URL}/movie/popular?language=pt-BR&page=${page}`,
    {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        accept: 'application/json',
      },
    }
  )

  if (!response.ok) {
    throw new Error('Não foi possível buscar os filmes populares.')
  }

  return response.json()
}


export async function getMovieDetails(id: string): Promise<MovieDetails> {
  const response = await fetch(
    `${API_URL}/movie/${id}?language=pt-BR`,
    {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        accept: 'application/json',
      },
    }
  )

  if (!response.ok) {
    throw new Error('Não foi possível buscar os detalhes do filme.')
  }

  return response.json()
}
