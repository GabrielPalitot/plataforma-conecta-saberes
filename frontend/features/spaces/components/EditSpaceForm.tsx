'use client';

import { useEffect } from 'react';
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
  Skeleton,
} from '@mui/material';
import { useRouter } from 'next/navigation';

import { useCoursesQuery } from '@/features/filters/use-filter-options';
import { CreateSpaceFormValues, createSpaceSchema } from '../schema/spaceForm';
import { useFilteredDisciplinesQuery, useSpaceDetails } from '../hooks/use-spaces-query';
import { useSpaceMutations } from '../hooks/use-space-mutations';

interface EditSpaceFormProps {
  spaceId: string;
}

export function EditSpaceForm({ spaceId }: EditSpaceFormProps) {
  const router = useRouter();

  const { space, isLoading: isLoadingSpace } = useSpaceDetails(spaceId);

  const { data: courses, isLoading: isLoadingCourses } = useCoursesQuery();

  const { updateSpace, isUpdating } = useSpaceMutations(spaceId);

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
    reset,
    formState: { errors },
  } = methods;

  const selectedCourseId = watch('courseId');
  const { data: disciplines, isLoading: isLoadingDisciplines } =
    useFilteredDisciplinesQuery(selectedCourseId);

  useEffect(() => {
    if (space) {
      reset({
        spaceName: space.spaceName,
        description: space.description || '',
        courseId: space.discipline?.courseId || '',
        disciplineId: space.disciplineId || '',
      });
    }
  }, [space, reset]);

  const onSubmit = (data: CreateSpaceFormValues) => {
    updateSpace({
      spaceName: data.spaceName,
      description: data.description,
      disciplineId: data.disciplineId,
    });
  };

  if (isLoadingSpace) {
    return (
      <Box sx={{ maxWidth: 600, mx: 'auto', p: 3 }}>
        <Skeleton variant="text" height={60} width="60%" />
        <Skeleton variant="rectangular" height={56} sx={{ my: 2 }} />
        <Skeleton variant="rectangular" height={120} sx={{ my: 2 }} />
        <Skeleton variant="rectangular" height={56} sx={{ my: 2 }} />
      </Box>
    );
  }

  return (
    <FormProvider {...methods}>
      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          maxWidth: 600,
          width: '100%',
          mx: 'auto',
          p: 3,
          backgroundColor: 'background.paper',
          borderRadius: 2,
          boxShadow: 1,
        }}
      >
        <Stack spacing={3}>
          <Typography variant="h5" fontWeight={600}>
            Editar Espaço
          </Typography>

          <TextField
            label="Nome do Espaço"
            fullWidth
            required
            {...register('spaceName')}
            error={!!errors.spaceName}
            helperText={errors.spaceName?.message}
            disabled={isUpdating}
          />

          <TextField
            label="Descrição (Opcional)"
            fullWidth
            multiline
            rows={4}
            {...register('description')}
            disabled={isUpdating}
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
                  onChange={(e) => {
                    field.onChange(e);
                    setValue('disciplineId', '');
                  }}
                  disabled={isLoadingCourses || isUpdating}
                >
                  {isLoadingCourses && (
                    <MenuItem value="">
                      <em>Carregando...</em>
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
                disabled={!selectedCourseId || isLoadingDisciplines || isUpdating}
              >
                <InputLabel id="discipline-select-label">Disciplina</InputLabel>
                <Select
                  labelId="discipline-select-label"
                  label="Disciplina"
                  {...field}
                  displayEmpty
                >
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

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, pt: 1 }}>
            <Button onClick={() => router.back()} disabled={isUpdating} color="inherit">
              Cancelar
            </Button>
            <Button type="submit" variant="contained" disabled={isUpdating || isLoadingDisciplines}>
              {isUpdating ? <CircularProgress size={24} color="inherit" /> : 'Salvar Alterações'}
            </Button>
          </Box>
        </Stack>
      </Box>
    </FormProvider>
  );
}
