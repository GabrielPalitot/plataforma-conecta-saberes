'use client';

import { AcademicDataFormValues } from '@/features/auth/schemas/register';
import {
  TextField,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from '@mui/material';
import { useEffect } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

export function AcademicDataForm() {
  const {
    register,
    control,
    formState: { errors },
    watch,
    setValue,
  } = useFormContext<AcademicDataFormValues>();
  const selectedRole = watch('designation');

  useEffect(() => {
    if (selectedRole !== 'ALUNO') {
      setValue('registrationNumber', '');
    }
  }, [selectedRole, setValue]);

  return (
    <Stack spacing={2} sx={{ mt: 3 }}>
      <Controller
        name="designation"
        control={control}
        render={({ field }) => (
          <FormControl fullWidth required error={!!errors.designation}>
            <InputLabel id="designation-label">Papel</InputLabel>
            <Select
              labelId="designation-label"
              id="designation"
              label="Papel"
              defaultValue=""
              {...field}
            >
              <MenuItem value="ALUNO">Aluno</MenuItem>
              <MenuItem value="PROFESSOR">Professor</MenuItem>
            </Select>
            {errors.designation && <FormHelperText>{errors.designation.message}</FormHelperText>}
          </FormControl>
        )}
      />

      {selectedRole === 'ALUNO' && (
        <TextField
          id="registrationNumber"
          label="Matrícula"
          fullWidth
          required
          error={!!errors.registrationNumber}
          helperText={errors.registrationNumber?.message}
          {...register('registrationNumber')}
        />
      )}
    </Stack>
  );
}
