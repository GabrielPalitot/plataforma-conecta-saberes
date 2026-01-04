'use client';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import Image from 'next/image';
import React, { useState } from 'react';
import { useLogin } from '../hooks/use-login';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginFormValues, loginSchema } from '../schemas/login';
import { useRouter } from 'next/navigation';
import { paths } from '@/common/paths';

export const LoginForm = () => {
  const router = useRouter();
  const { login, isLoading, isError } = useLogin();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    login({ email: data.email, password: data.password });
  };

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        width: '100%',
        maxWidth: 400,
        padding: 4,
        borderRadius: 2,
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        backgroundColor: 'background.paper',
      }}
    >
      <Stack spacing={2} alignItems="center">
        <Image src="/ufc-logo.svg" alt="Brasão da UFC" width={80} height={100} priority />
        <Typography variant="h5" component="h1" fontWeight="600">
          UFC Conecta Saberes
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Plataforma de Gestão Acadêmica
        </Typography>

        {isError && (
          <Alert severity="error" sx={{ width: '100%' }}>
            Falha ao entrar. Verifique as mensagens de erro.
          </Alert>
        )}

        <TextField
          label="Email Institucional"
          placeholder="seu.email@alu.ufc.br"
          fullWidth
          {...register('email')}
          error={!!errors.email}
          helperText={errors.email?.message}
          disabled={isLoading}
        />
        <TextField
          label="Senha"
          fullWidth
          type={showPassword ? 'text' : 'password'}
          {...register('password')}
          error={!!errors.password}
          helperText={errors.password?.message}
          disabled={isLoading}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label="alternar visibilidade da senha"
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={isLoading}
          sx={{ mt: 2, py: 1.5 }}
        >
          {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Entrar'}
        </Button>

        <Stack spacing={1} alignItems="center" sx={{ mt: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Problemas para acessar?
          </Typography>

          <Button
            sx={{ textTransform: 'none' }}
            variant="text"
            LinkComponent={Link}
            href={paths.register}
          >
            Registre-se Aqui!
          </Button>

          <Button
            sx={{ textTransform: 'none' }}
            variant="text"
            LinkComponent={Link}
            href={paths.forgot_password}
          >
            Esqueci minha Senha
          </Button>

          <Typography
            variant="caption"
            color="primary"
            sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' }, mt: 1 }}
          >
            Contate o suporte técnico
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );
};
