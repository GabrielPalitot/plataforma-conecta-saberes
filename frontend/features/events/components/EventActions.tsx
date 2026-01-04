'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { EventParticipationCreateDtoParticipationStatusEnum as ParticipationStatus } from '@/lib/generated-api';
import { eventParticipationsApi } from '@/common/api-client';
import { Button, Stack, CircularProgress, useTheme, useMediaQuery } from '@mui/material';
import { toast } from 'react-hot-toast';

interface EventActionsProps {
  eventId: string;
  currentStatus?: ParticipationStatus | null;
  spaceId: string;
}

export function EventActions({ eventId, currentStatus, spaceId }: EventActionsProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const buttonSize = isMobile ? 'medium' : 'small';
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (newStatus: ParticipationStatus) =>
      eventParticipationsApi.eventParticipationControllerParticipateEvent({
        eventId,
        eventParticipationCreateDto: { participationStatus: newStatus },
      }),
    onSuccess: () => {
      toast.success('Sua resposta foi salva!');
      queryClient.invalidateQueries({
        queryKey: ['events', { spaceId }],
      });
      queryClient.invalidateQueries({
        queryKey: ['events', { eventId }],
      });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.data?.message || 'Não foi possível salvar sua resposta.');
    },
  });

  const handleParticipate = (status: ParticipationStatus) => {
    mutation.mutate(status);
  };

  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={1}
      sx={{ mt: 2, width: 'fit-content' }}
      onClick={(e) => e.stopPropagation()}
    >
      {mutation.isPending ? (
        <CircularProgress size={24} />
      ) : (
        <>
          <Button
            size={buttonSize}
            variant={currentStatus === ParticipationStatus.Confirmed ? 'contained' : 'outlined'}
            color="success"
            onClick={() => handleParticipate(ParticipationStatus.Confirmed)}
          >
            Confirmar
          </Button>
          <Button
            size={buttonSize}
            variant={currentStatus === ParticipationStatus.Maybe ? 'contained' : 'outlined'}
            color="warning"
            onClick={() => handleParticipate(ParticipationStatus.Maybe)}
          >
            Talvez
          </Button>
          <Button
            size={buttonSize}
            variant={currentStatus === ParticipationStatus.Declined ? 'contained' : 'outlined'}
            color="error"
            onClick={() => handleParticipate(ParticipationStatus.Declined)}
          >
            Recusar
          </Button>
        </>
      )}
    </Stack>
  );
}
