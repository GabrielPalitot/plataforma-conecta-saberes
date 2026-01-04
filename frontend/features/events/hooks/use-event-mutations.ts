'use client';
import { eventsApi } from '@/common/api-client';
import { paths } from '@/common/paths';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { CreateEventFormValues } from '../schema/create-event';
import { EventCreateDto } from '@/lib/generated-api';

export const useEventMutations = (spaceId?: string) => {
  const queryClient = useQueryClient();
  const router = useRouter();

  const handleError = (error: unknown, defaultMsg: string) => {
    const axiosError = error as AxiosError<{ data?: { message?: string | string[] } }>;
    const msg = axiosError.response?.data?.data?.message;
    const displayMsg = Array.isArray(msg) ? msg[0] : msg || defaultMsg;
    toast.error(displayMsg);
  };

  const createMutation = useMutation({
    mutationFn: async (formData: CreateEventFormValues) => {
      if (!spaceId) throw new Error('Space ID is required to create an event');

      const apiPayload: EventCreateDto = {
        ...formData,
        startTime:
          formData.startTime instanceof Date
            ? formData.startTime.toISOString()
            : new Date(formData.startTime).toISOString(),
        endTime:
          formData.endTime instanceof Date
            ? formData.endTime.toISOString()
            : new Date(formData.endTime).toISOString(),
        spaceId: spaceId,
      };

      return eventsApi.eventControllerCreateEvent({ eventCreateDto: apiPayload });
    },
    onSuccess: () => {
      toast.success('Evento criado com sucesso!');

      queryClient.invalidateQueries({ queryKey: ['events'] });
      if (spaceId) {
        queryClient.invalidateQueries({ queryKey: ['events', { spaceId }] });
        queryClient.invalidateQueries({ queryKey: ['eventsList', spaceId] });
        queryClient.invalidateQueries({ queryKey: ['upcomingEvents', 'sidebar', spaceId] });
        queryClient.invalidateQueries({ queryKey: ['eventsList', spaceId] });
        queryClient.invalidateQueries({ queryKey: ['upcomingEvents', 'sidebar', spaceId] });
      }
    },
    onError: (error) => handleError(error, 'Erro ao criar evento.'),
  });

  const deleteEventMutation = useMutation({
    mutationFn: (eventId: string) => eventsApi.eventControllerDeleteEvent({ id: eventId }),
    onSuccess: () => {
      toast.success('Evento excluído com sucesso.');
      if (spaceId) {
        queryClient.invalidateQueries({ queryKey: ['events', { spaceId }] });
        queryClient.invalidateQueries({ queryKey: ['events', 'upcoming'] }); // Limpa sidebar
        router.push(paths.spaces.details(spaceId));
      } else {
        router.back();
      }
    },
    onError: (error) => handleError(error, 'Erro ao excluir evento.'),
  });

  return {
    createEvent: createMutation.mutate,
    isCreating: createMutation.isPending,
    deleteEvent: deleteEventMutation.mutate,
    isDeleting: deleteEventMutation.isPending,
  };
};
