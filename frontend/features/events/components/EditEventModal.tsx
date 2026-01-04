'use client';

import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from '@mui/material';
import { toast } from 'react-hot-toast';
import { eventsApi } from '@/common/api-client';
import { createEventSchema, CreateEventFormValues } from '../schema/create-event';
import { EventResponseDto, EventCreateDtoEventTypeEnum } from '@/lib/generated-api';

interface EditEventModalProps {
  open: boolean;
  onClose: () => void;
  event: EventResponseDto;
}

const formatDateForInput = (dateString: string | Date) => {
  const date = new Date(dateString);
  const offset = date.getTimezoneOffset();
  const adjustedDate = new Date(date.getTime() - offset * 60 * 1000);
  return adjustedDate.toISOString().slice(0, 16);
};

export function EditEventModal({ open, onClose, event }: EditEventModalProps) {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm<CreateEventFormValues>({
    resolver: zodResolver(createEventSchema),
  });

  useEffect(() => {
    if (event && open) {
      reset({
        title: event.title,
        eventDescription: event.eventDescription || '',
        eventType: event.eventType as EventCreateDtoEventTypeEnum,
        locationOrLink: event.locationOrLink || '',
        startTime: formatDateForInput(event.startTime) as any,
        endTime: formatDateForInput(event.endTime) as any,
      });
    }
  }, [event, open, reset]);

  const mutation = useMutation({
    mutationFn: (data: CreateEventFormValues) => {
      return eventsApi.eventControllerUpdateEvent({
        id: event.id,
        eventUpdateDto: {
          title: data.title,
          eventDescription: data.eventDescription,
          eventType: data.eventType,
          locationOrLink: data.locationOrLink,
          startTime: new Date(data.startTime).toISOString(),
          endTime: new Date(data.endTime).toISOString(),
        },
      });
    },
    onSuccess: () => {
      toast.success('Evento atualizado com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['events', { eventId: event.id }] });
      queryClient.invalidateQueries({ queryKey: ['events'] }); // Atualiza listas
      onClose();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.data?.message || 'Erro ao atualizar evento.');
    },
  });

  const onSubmit = (data: CreateEventFormValues) => {
    mutation.mutate(data);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>Editar Evento</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 2 }}>
            <TextField
              label="Título do Evento"
              fullWidth
              required
              {...register('title')}
              error={!!errors.title}
              helperText={errors.title?.message}
            />
            <TextField
              label="Descrição"
              fullWidth
              multiline
              rows={3}
              {...register('eventDescription')}
            />
            <Controller
              name="eventType"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth required error={!!errors.eventType}>
                  <InputLabel id="edit-event-type-label">Tipo de Evento</InputLabel>
                  <Select labelId="edit-event-type-label" label="Tipo de Evento" {...field}>
                    <MenuItem value={EventCreateDtoEventTypeEnum.InPerson}>Presencial</MenuItem>
                    <MenuItem value={EventCreateDtoEventTypeEnum.Online}>Online</MenuItem>
                  </Select>
                  {errors.eventType && <FormHelperText>{errors.eventType.message}</FormHelperText>}
                </FormControl>
              )}
            />
            <TextField
              label="Início"
              type="datetime-local"
              fullWidth
              required
              {...register('startTime', { valueAsDate: true })}
              error={!!errors.startTime}
              helperText={errors.startTime?.message}
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              label="Término"
              type="datetime-local"
              fullWidth
              required
              {...register('endTime', { valueAsDate: true })}
              error={!!errors.endTime}
              helperText={errors.endTime?.message}
              InputLabelProps={{ shrink: true }}
            />
            <TextField label="Local ou Link" fullWidth {...register('locationOrLink')} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={onClose} disabled={mutation.isPending} color="inherit">
            Cancelar
          </Button>
          <Button type="submit" variant="contained" disabled={mutation.isPending}>
            {mutation.isPending ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              'Salvar Alterações'
            )}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
