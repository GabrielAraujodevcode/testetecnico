
import { useQuery } from '@tanstack/react-query'
import { getMovieDetails } from '../services/tmdb'

export function useMovieDetails(id: string) {
  return useQuery({
    queryKey: ['movie', 'details', id],
    queryFn: () => getMovieDetails(id),
    enabled: Boolean(id),
  })
}
