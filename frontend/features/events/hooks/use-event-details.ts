'use client';

import { useQuery } from '@tanstack/react-query';
import { eventsApi } from '@/common/api-client';
import { AxiosError } from 'axios';

export const useEventDetails = (eventId: string) => {
  const eventQuery = useQuery({
    queryKey: ['events', { eventId }],
    queryFn: () => eventsApi.eventControllerGetEventById({ id: eventId }),
    enabled: !!eventId,

    retry: (failureCount, error) => {
      if (error instanceof AxiosError && error.response) {
        const status = error.response.status;
        if (status === 401 || status === 403 || status === 404) {
          return false;
        }
      }
      return failureCount < 2;
    },
  });

  return {
    event: eventQuery.data?.data.data,
    isLoading: eventQuery.isLoading,
    isError: eventQuery.isError,
  };
};
