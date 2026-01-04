'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  CircularProgress,
  Alert,
} from '@mui/material';
import { createCourseSchema, CreateCourseFormValues } from '../schema/create-course';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { coursesApi } from '@/common/api-client';
import { AxiosError } from 'axios';
import { useAuth } from '@/hooks/use-auth';

interface CreateCourseModalProps {
  open: boolean;
  onClose: () => void;
}

export function CreateCourseModal({ open, onClose }: CreateCourseModalProps) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateCourseFormValues>({
    resolver: zodResolver(createCourseSchema),
  });

  const mutation = useMutation({
    mutationFn: (data: CreateCourseFormValues) => {
      if (!user?.id) throw new Error('Usuário não autenticado');
      return coursesApi.courseControllerCreateCourse({
        courseCreateDto: {
          ...data,
          courseCode: data.courseCode ?? '',
          creatorId: user.id,
        },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'courses'] });
      handleClose();
    },
  });

  const handleClose = () => {
    reset();
    mutation.reset();
    onClose();
  };

  const onSubmit = (data: CreateCourseFormValues) => {
    mutation.mutate(data);
  };

  const apiError =
    mutation.error instanceof AxiosError ? mutation.error.response?.data?.data?.message : null;

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>Criar Novo Curso</DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 1 }}>
            {apiError && <Alert severity="error">{apiError}</Alert>}
            <TextField
              autoFocus
              label="Nome do Curso"
              fullWidth
              required
              {...register('name')}
              error={!!errors.name}
              helperText={errors.name?.message}
            />
            <TextField
              label="Código do Curso (Opcional)"
              fullWidth
              {...register('courseCode')}
              error={!!errors.courseCode}
              helperText={errors.courseCode?.message}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} disabled={mutation.isPending}>
            Cancelar
          </Button>
          <Button type="submit" variant="contained" disabled={mutation.isPending}>
            {mutation.isPending ? <CircularProgress size={24} /> : 'Salvar'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
