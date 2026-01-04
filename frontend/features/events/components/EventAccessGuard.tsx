'use client';

import { ReactNode } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { useEventDetails } from '../hooks/use-event-details';
import AccessDenied from '@/features/auth/components/AcessDenied';

interface EventAccessGuardProps {
  children: ReactNode;
  eventId: string;
}

export default function EventAccessGuard({ children, eventId }: EventAccessGuardProps) {
  const { event, isLoading, isError } = useEventDetails(eventId);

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

  if (isError || !event) {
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
        <AccessDenied message="Você não tem acesso a este evento ou ele não existe." />
      </Box>
    );
  }

  return <>{children}</>;
}
