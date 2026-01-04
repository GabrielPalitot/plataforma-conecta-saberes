'use client';

import { useForm, Controller } from 'react-hook-form';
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
} from '@mui/material';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { disciplinesApi } from '@/common/api-client';
import { useCoursesQuery, useProfessorsQuery } from '@/features/filters/use-filter-options';
import { CreateDisciplineFormValues, createDisciplineSchema } from '../schema/create-discipline';

interface CreateDisciplineModalProps {
  open: boolean;
  onClose: () => void;
}

export function CreateDisciplineModal({ open, onClose }: CreateDisciplineModalProps) {
  const queryClient = useQueryClient();
  const { data: courses, isLoading: isLoadingCourses } = useCoursesQuery();
  const { data: professors, isLoading: isLoadingProfessors } = useProfessorsQuery();

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateDisciplineFormValues>({
    resolver: zodResolver(createDisciplineSchema),
    defaultValues: { name: '', disciplineCode: '', courseId: '', assignedTo: '' },
  });

  const mutation = useMutation({
    mutationFn: (data: CreateDisciplineFormValues) =>
      disciplinesApi.disciplineControllerCreateDiscipline({ disciplineCreateDto: data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'disciplines'] });
      handleClose();
    },
  });

  const handleClose = () => {
    reset();
    mutation.reset();
    onClose();
  };

  const onSubmit = (data: CreateDisciplineFormValues) => mutation.mutate(data);

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>Criar Nova Disciplina</DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <TextField
              label="Nome da Disciplina"
              fullWidth
              required
              {...register('name')}
              error={!!errors.name}
              helperText={errors.name?.message}
            />
            <TextField
              label="Código da Disciplina"
              fullWidth
              required
              {...register('disciplineCode')}
              error={!!errors.disciplineCode}
              helperText={errors.disciplineCode?.message}
            />
            <Controller
              name="courseId"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth required error={!!errors.courseId}>
                  <InputLabel>Curso</InputLabel>
                  <Select label="Curso" {...field} disabled={isLoadingCourses}>
                    {courses?.map((c) => (
                      <MenuItem key={c.id} value={c.id}>
                        {c.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.courseId && <FormHelperText>{errors.courseId.message}</FormHelperText>}
                </FormControl>
              )}
            />
            <Controller
              name="assignedTo"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth required error={!!errors.assignedTo}>
                  <InputLabel>Professor Responsável</InputLabel>
                  <Select label="Professor Responsável" {...field} disabled={isLoadingProfessors}>
                    {professors?.map((p) => (
                      <MenuItem key={p.id} value={p.id}>
                        {p.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.assignedTo && (
                    <FormHelperText>{errors.assignedTo.message}</FormHelperText>
                  )}
                </FormControl>
              )}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancelar</Button>
          <Button type="submit" variant="contained" disabled={mutation.isPending}>
            {mutation.isPending ? <CircularProgress size={24} /> : 'Salvar'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
