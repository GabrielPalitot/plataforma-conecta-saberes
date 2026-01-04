'use client';

import { useQuery } from '@tanstack/react-query';
import { eventsApi } from '@/common/api-client';

export const useEvents = (page: number = 1, limit: number = 10, filters?: any) => {
  const eventsQuery = useQuery({
    queryKey: ['events', { page, limit, ...filters }],
    queryFn: () =>
      eventsApi.eventControllerGetAllEvents({
        page,
        limit,
        ...filters,
      }),
  });

  const responseData = eventsQuery.data?.data;

  return {
    events: responseData?.data.data,
    total: responseData?.data.total || 0,
    totalPages: responseData?.data.totalPages || 0,
    isLoading: eventsQuery.isLoading,
    isError: eventsQuery.isError,
  };
};
