'use client';

import { useForm, Controller, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  CircularProgress,
} from '@mui/material';
import { createSpaceSchema, CreateSpaceFormValues } from '../schema/spaceForm';
import { useFilteredDisciplinesQuery } from '../hooks/use-spaces-query';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useCoursesQuery } from '../../filters/use-filter-options';
import { useSpaceMutations } from '../hooks/use-space-mutations';

export function CreateSpaceForm() {
  const router = useRouter();
  const { data: courses, isLoading: isLoadingCourses } = useCoursesQuery();
  const { createSpace, isCreating } = useSpaceMutations();
  const methods = useForm<CreateSpaceFormValues>({
    resolver: zodResolver(createSpaceSchema),
    defaultValues: {
      spaceName: '',
      description: '',
      courseId: '',
      disciplineId: '',
    },
  });

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = methods;

  const selectedCourseId = watch('courseId');

  const { data: disciplines, isLoading: isLoadingDisciplines } =
    useFilteredDisciplinesQuery(selectedCourseId);

  useEffect(() => {
    setValue('disciplineId', '');
  }, [selectedCourseId, setValue]);

  const onSubmit = (data: CreateSpaceFormValues) => {
    createSpace(data);
  };

  return (
    <FormProvider {...methods}>
      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          maxWidth: 600,
          mx: 'auto',
          p: 3,
          backgroundColor: 'background.paper',
          borderRadius: 2,
          boxShadow: 1,
        }}
      >
        <Stack spacing={3}>
          <Typography variant="h5" fontWeight={600}>
            Criar Novo Espaço de Colaboração
          </Typography>

          <TextField
            label="Nome do Espaço"
            fullWidth
            required
            {...register('spaceName')}
            error={!!errors.spaceName}
            helperText={errors.spaceName?.message}
          />
          <TextField
            label="Descrição (Opcional)"
            fullWidth
            multiline
            rows={4}
            {...register('description')}
          />

          <Controller
            name="courseId"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth required error={!!errors.courseId}>
                <InputLabel id="course-select-label">Curso</InputLabel>
                <Select
                  labelId="course-select-label"
                  label="Curso"
                  {...field}
                  disabled={isLoadingCourses}
                >
                  {isLoadingCourses && (
                    <MenuItem value="">
                      <em>Carregando Cursos...</em>
                    </MenuItem>
                  )}
                  {courses?.map((course) => (
                    <MenuItem key={course.id} value={course.id}>
                      {course.name}
                    </MenuItem>
                  ))}
                </Select>
                {errors.courseId && <FormHelperText>{errors.courseId.message}</FormHelperText>}
              </FormControl>
            )}
          />

          <Controller
            name="disciplineId"
            control={control}
            render={({ field }) => (
              <FormControl
                fullWidth
                required
                error={!!errors.disciplineId}
                disabled={!selectedCourseId || isLoadingDisciplines}
              >
                <InputLabel id="discipline-select-label">Disciplina</InputLabel>
                <Select labelId="discipline-select-label" label="Disciplina" {...field}>
                  {isLoadingDisciplines && (
                    <MenuItem value="">
                      <em>Carregando Disciplinas...</em>
                    </MenuItem>
                  )}
                  {!isLoadingDisciplines && disciplines?.length === 0 && (
                    <MenuItem value="">
                      <em>Nenhuma disciplina encontrada para este curso</em>
                    </MenuItem>
                  )}
                  {disciplines?.map((discipline) => (
                    <MenuItem key={discipline.id} value={discipline.id}>
                      {discipline.name} ({discipline.disciplineCode})
                    </MenuItem>
                  ))}
                </Select>
                {errors.disciplineId && (
                  <FormHelperText>{errors.disciplineId.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
            <Button onClick={() => router.back()} disabled={isCreating}>
              Cancelar
            </Button>
            <Button type="submit" variant="contained" disabled={isCreating || isLoadingDisciplines}>
              {isCreating ? <CircularProgress size={24} /> : 'Criar Espaço'}
            </Button>
          </Box>
        </Stack>
      </Box>
    </FormProvider>
  );
}
