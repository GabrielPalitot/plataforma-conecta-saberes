'use client';

import { PersonalDataFormValues } from '@/features/auth/schemas/register';
import { TextField, Stack, Alert } from '@mui/material';
import { useFormContext, UseFormReturn } from 'react-hook-form';
import { z } from 'zod';

export function PersonalDataForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext<PersonalDataFormValues>();

  return (
    <Stack spacing={2} sx={{ mt: 3 }}>
      <TextField
        id="name"
        label="Nome Completo"
        fullWidth
        required
        error={!!errors.name}
        helperText={errors.name?.message as string}
        {...register('name')}
      />
      <TextField
        id="email"
        label="Email Institucional"
        fullWidth
        required
        error={!!errors.email}
        helperText={errors.email?.message as string}
        {...register('email')}
      />
      <TextField
        id="password"
        label="Senha"
        type="password"
        fullWidth
        required
        error={!!errors.password}
        helperText={errors.password?.message as string}
        {...register('password')}
      />
      <TextField
        id="confirmPassword"
        label="Confirmar Senha"
        type="password"
        fullWidth
        required
        error={!!errors.confirmPassword}
        helperText={errors.confirmPassword?.message as string}
        {...register('confirmPassword')}
      />
      <Alert severity="info" icon={false} sx={{ mt: 1 }}>
        Certifique-se de usar seu email institucional oficial da UFC para validar seu cadastro.
      </Alert>
    </Stack>
  );
}
