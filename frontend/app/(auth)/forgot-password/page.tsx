'use client';
import { Box, Button, TextField, Typography, Stack, CircularProgress } from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { usePasswordRecovery } from '@/features/auth/hooks/use-password-recovery';
import Link from 'next/link';
import { paths } from '@/common/paths';

const schema = z.object({
  email: z.string().email('Email inválido').min(1, 'Email obrigatório'),
});

export default function ForgotPasswordPage() {
  const { forgotPassword, isForgotLoading } = usePasswordRecovery();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        bgcolor: 'background.default',
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit((data) => forgotPassword(data))}
        sx={{ maxWidth: 400, width: '100%', p: 4, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}
      >
        <Stack spacing={3}>
          <Typography variant="h5" fontWeight={600} textAlign="center">
            Recuperar Senha
          </Typography>
          <Typography variant="body2" color="text.secondary" textAlign="center">
            Informe seu email institucional para receber o link de redefinição.
          </Typography>

          <TextField
            label="Email"
            fullWidth
            {...register('email')}
            error={!!errors.email}
            helperText={errors.email?.message as string}
          />

          <Button type="submit" variant="contained" size="large" disabled={isForgotLoading}>
            {isForgotLoading ? <CircularProgress size={24} /> : 'Enviar Email'}
          </Button>

          <Button variant="text" LinkComponent={Link} href={paths.login}>
            Voltar para Login
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
