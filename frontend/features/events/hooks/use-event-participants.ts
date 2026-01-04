import { useQuery } from '@tanstack/react-query';
import { eventParticipationsApi } from '@/common/api-client';

export const useEventParticipants = (eventId: string, page = 1, limit = 10) => {
  const query = useQuery({
    queryKey: ['event-participants', { eventId, page, limit }],
    queryFn: () =>
      eventParticipationsApi.eventParticipationControllerGetEventParticipants({
        eventId,
        page,
        limit,
      }),
    enabled: !!eventId,
  });

  return {
    participants: query.data?.data.data.data || [],
    total: query.data?.data.data.total || 0,
    isLoading: query.isLoading,
    isError: query.isError,
  };
};
