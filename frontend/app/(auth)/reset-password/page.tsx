'use client';

import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Box, Button, Stack, TextField, Typography, CircularProgress } from '@mui/material';
import { usePasswordRecovery } from '@/features/auth/hooks/use-password-recovery';
import { Suspense } from 'react';

const schema = z.object({
  password: z.string().min(8, 'Mínimo 8 caracteres'),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: "As senhas não coincidem",
  path: ["confirmPassword"],
});

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const { resetPassword, isResetLoading } = usePasswordRecovery();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  if (!token) {
    return <Typography p={4} color="error" textAlign="center">Token inválido ou não fornecido.</Typography>;
  }

  const onSubmit = (data: any) => {
    resetPassword({
      token,
      newPassword: data.password,
    });
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ width: '100%', maxWidth: 400, p: 4, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}
    >
      <Stack spacing={3} alignItems="center">
        <Typography variant="h5" fontWeight="bold">Criar Nova Senha</Typography>

        <TextField
          label="Nova Senha"
          type="password"
          fullWidth
          {...register('password')}
          error={!!errors.password}
          helperText={errors.password?.message as string}
        />

        <TextField
          label="Confirmar Senha"
          type="password"
          fullWidth
          {...register('confirmPassword')}
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message as string}
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={isResetLoading}
        >
          {isResetLoading ? <CircularProgress size={24} color="inherit" /> : 'Salvar Nova Senha'}
        </Button>
      </Stack>
    </Box>
  );
}

export default function ResetPasswordPage() {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', justifyContent: 'center', alignItems: 'center', bgcolor: 'background.default' }}>
      <Suspense fallback={<CircularProgress />}>
        <ResetPasswordForm />
      </Suspense>
    </Box>
  );
}