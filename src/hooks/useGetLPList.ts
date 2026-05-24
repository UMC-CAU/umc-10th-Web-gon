import { useInfiniteQuery } from '@tanstack/react-query';
import { getLPList } from '../apis/lp';
import { QUERY_KEYS } from '../constants/queryKeys';

export const useGetLPList = (sort: 'ascending' | 'descending', search: string) => {
  const trimmedSearch = search.trim();

  return useInfiniteQuery({
    queryKey: [QUERY_KEYS.LPS, sort, trimmedSearch],
    queryFn: ({ pageParam }) =>
      getLPList({
        sort,
        cursor: pageParam,
        limit: 20,
        ...(trimmedSearch ? { search: trimmedSearch } : {}),
      }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      if (!lastPage.data?.hasNext) return undefined;
      return lastPage.data.nextCursor;
    },
    enabled: search.length === 0 || !!trimmedSearch,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
  });
};
