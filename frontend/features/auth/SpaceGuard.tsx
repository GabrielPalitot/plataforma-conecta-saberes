'use client';

import { ReactNode } from 'react';
import { LinearProgress } from '@mui/material';
import { useSpaceRole } from '@/features/spaces/hooks/use-space-role';
import { SpaceMemberResponseDtoSpaceRoleEnum as SpaceRole } from '@/lib/generated-api';
import AccessDenied from './components/AcessDenied';

interface SpaceGuardProps {
  spaceId: string;
  children: ReactNode;
  allowedRoles?: SpaceRole[];
  showLoading?: boolean;
}

export default function SpaceGuard({
  spaceId,
  children,
  allowedRoles,
  showLoading = true,
}: SpaceGuardProps) {
  const { data: role, isLoading, isError } = useSpaceRole(spaceId);

  if (isLoading && showLoading) {
    return <LinearProgress sx={{ width: '100%' }} />;
  }

  if (isError) {
    return <AccessDenied message="Você não tem acesso a este espaço." />;
  }

  if (allowedRoles && role) {
    const hasPermission = allowedRoles.includes(role);
    if (!hasPermission) {
      return <AccessDenied message="Você não pode acessar esse recurso do espaço" />;
    }
  }

  return <>{children}</>;
}
