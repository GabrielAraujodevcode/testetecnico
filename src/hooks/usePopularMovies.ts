
import { useInfiniteQuery } from '@tanstack/react-query'
import { getPopularMovies } from '../services/tmdb'

export function usePopularMovies() {
  return useInfiniteQuery({
    queryKey: ['movies', 'popular'],

    queryFn: ({ pageParam }) => getPopularMovies(pageParam),

    initialPageParam: 1,

    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1
      }

      return undefined
    },
  })
}
