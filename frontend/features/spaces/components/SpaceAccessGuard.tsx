'use client';

import { ReactNode } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { useSpaceRole } from '@/features/spaces/hooks/use-space-role';
import AccessDenied from '@/features/auth/components/AcessDenied';
import ResourceNotFound from './ResourceNotFound';
import { AxiosError } from 'axios';

interface SpaceAccessGuardProps {
  children: ReactNode;
  spaceId: string;
}

export default function SpaceAccessGuard({ children, spaceId }: SpaceAccessGuardProps) {
  const { data: role, isLoading, isError, error } = useSpaceRole(spaceId);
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

  if (isError || !role) {
    const axiosError = error as AxiosError;
    const status = axiosError?.response?.status;

    if (status === 404) {
      return <ResourceNotFound message="Este espaço de colaboração não existe ou foi excluído." />;
    }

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
        <AccessDenied message="Você não tem permissão para acessar este espaço." />
      </Box>
    );
  }

  return <>{children}</>;
}
