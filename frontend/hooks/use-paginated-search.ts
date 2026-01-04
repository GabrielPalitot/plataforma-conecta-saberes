'use client';

import { useState } from 'react';
import { useDebounce } from './use-debounce';
import { useQuery } from '@tanstack/react-query';

interface PaginatedData<T> {
  data: T[];
  totalPages: number;
  total: number;
  limit: number;
  page: number;
}

type FetcherFn<T, F> = (params: {
  page: number;
  limit: number;
  search: string;
  filters: F;
}) => Promise<PaginatedData<T>>;

interface UsePaginatedSearchOptions<T, F> {
  queryKey: (string | object)[];
  fetcher: FetcherFn<T, F>;
  initialFilters: F;
  initialLimit?: number;
}

export function usePaginatedSearch<T, F>({
  queryKey,
  fetcher,
  initialFilters,
  initialLimit = 3,
}: UsePaginatedSearchOptions<T, F>) {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<F>(initialFilters);
  const [limit, setLimit] = useState(initialLimit);

  const debouncedSearch = useDebounce(searchQuery, 500);

  const queryResult = useQuery({
    queryKey: [...queryKey, { page, limit, search: debouncedSearch, filters }],
    queryFn: () => fetcher({ page, limit, search: debouncedSearch, filters }),
  });

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleSearchChange = (newSearch: string) => {
    setSearchQuery(newSearch);
    setPage(1);
  };

  const handleFilterChange = (newFilters: F) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  return {
    ...queryResult,
    data: queryResult.data?.data ?? [],
    totalPages: queryResult.data?.totalPages ?? 1,
    total: queryResult.data?.total ?? 0,

    page,
    limit,
    searchQuery,
    filters,
    handlePageChange,
    handleSearchChange,
    handleFilterChange,
    handleLimitChange,
  };
}
