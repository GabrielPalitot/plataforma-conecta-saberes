'use client';

import { useEffect, useState } from 'react'; // Importe useState e useEffect
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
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
  FormControlLabel,
  Checkbox,
  Grid,
} from '@mui/material';
import { createEventSchema, CreateEventFormValues } from '../schema/create-event';
import { EventCreateDtoEventTypeEnum } from '@/lib/generated-api';
import { useEventMutations } from '../hooks/use-event-mutations';

interface CreateEventModalProps {
  open: boolean;
  onClose: () => void;
  spaceId: string;
}

const DURATION_OPTIONS = [
  { label: '30 minutos', value: 30 },
  { label: '45 minutos', value: 45 },
  { label: '1 hora', value: 60 },
  { label: '1 hora e 30 min', value: 90 },
  { label: '2 horas', value: 120 },
  { label: '3 horas', value: 180 },
  { label: '4 horas', value: 240 },
  { label: 'Personalizado', value: 'custom' },
];

const toLocalISOString = (date: Date) => {
  const pad = (n: number) => n.toString().padStart(2, '0');
  return (
    date.getFullYear() +
    '-' +
    pad(date.getMonth() + 1) +
    '-' +
    pad(date.getDate()) +
    'T' +
    pad(date.getHours()) +
    ':' +
    pad(date.getMinutes())
  );
};

export function CreateEventModal({ open, onClose, spaceId }: CreateEventModalProps) {
  const { createEvent, isCreating } = useEventMutations(spaceId);

  const [duration, setDuration] = useState<number | 'custom'>(120);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
    watch,
    setValue,
  } = useForm<CreateEventFormValues>({
    resolver: zodResolver(createEventSchema),
    defaultValues: {
      eventType: EventCreateDtoEventTypeEnum.Online,
      notifyMembers: false,
    },
  });

  const startTimeValue = watch('startTime');

  useEffect(() => {
    if (open) {
      const now = new Date();
      now.setMinutes(0, 0, 0);
      now.setHours(now.getHours() + 1);

      const startStr = toLocalISOString(now);

      const end = new Date(now.getTime() + 60 * 60000);
      const endStr = toLocalISOString(end);

      setValue('startTime', startStr as any);
      setValue('endTime', endStr as any);
      setDuration(60);
    }
  }, [open, setValue]);

  useEffect(() => {
    if (!startTimeValue || duration === 'custom') return;

    const start = new Date(startTimeValue);
    if (isNaN(start.getTime())) return;

    const end = new Date(start.getTime() + (duration as number) * 60000);
    const endStr = toLocalISOString(end);

    setValue('endTime', endStr as any);
  }, [startTimeValue, duration, setValue]);

  const handleManualEndTimeChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setValue('endTime', e.target.value as any);
    setDuration('custom');
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (data: CreateEventFormValues) => {
    createEvent(data, {
      onSuccess: () => {
        handleClose();
      },
    });
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>Criar Novo Evento</DialogTitle>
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

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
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
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth>
                  <InputLabel id="duration-label">Duração</InputLabel>
                  <Select
                    labelId="duration-label"
                    label="Duração"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value as number | 'custom')}
                  >
                    {DURATION_OPTIONS.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>

            <TextField
              label="Término (Calculado automaticamente)"
              type="datetime-local"
              fullWidth
              required
              {...register('endTime', { valueAsDate: true })}
              onChange={(e) => {
                register('endTime').onChange(e);
                handleManualEndTimeChange(e);
              }}
              error={!!errors.endTime}
              helperText={errors.endTime?.message}
              InputLabelProps={{ shrink: true }}
            />

            <Controller
              name="eventType"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth required error={!!errors.eventType}>
                  <InputLabel id="event-type-label">Tipo de Evento</InputLabel>
                  <Select labelId="event-type-label" label="Tipo de Evento" {...field}>
                    <MenuItem value={EventCreateDtoEventTypeEnum.InPerson}>Presencial</MenuItem>
                    <MenuItem value={EventCreateDtoEventTypeEnum.Online}>Online</MenuItem>
                  </Select>
                  {errors.eventType && <FormHelperText>{errors.eventType.message}</FormHelperText>}
                </FormControl>
              )}
            />

            <TextField label="Local ou Link (Opcional)" fullWidth {...register('locationOrLink')} />

            <TextField
              label="Descrição (Opcional)"
              fullWidth
              multiline
              rows={3}
              {...register('eventDescription')}
            />

            <Controller
              name="notifyMembers"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  control={<Checkbox {...field} checked={field.value} color="primary" />}
                  label="Notificar todos os membros por e-mail"
                />
              )}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={handleClose} disabled={isCreating}>
            Cancelar
          </Button>
          <Button type="submit" variant="contained" disabled={isCreating}>
            {isCreating ? <CircularProgress size={24} /> : 'Criar Evento'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
