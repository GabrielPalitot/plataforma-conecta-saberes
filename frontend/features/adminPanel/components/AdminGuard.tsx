'use client';

import { ReactNode } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { useAuth } from '@/hooks/use-auth';
import AccessDenied from '@/features/auth/components/AcessDenied'; // Ajuste o import conforme seu projeto
import { UserResponseDtoUserRoleEnum } from '@/lib/generated-api';

interface AdminGuardProps {
  children: ReactNode;
}

export default function AdminGuard({ children }: AdminGuardProps) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          width: '100%',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!user || user.userRole !== UserResponseDtoUserRoleEnum.Admin) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          p: 2,
        }}
      >
        <AccessDenied message="Você não tem permissão para acessar o Painel Administrativo." />
      </Box>
    );
  }

  return <>{children}</>;
}
