'use client';

import { createContext, useContext, ReactNode } from 'react';
import { CollaborationSpaceResponseDtoCurrentUserRoleEnum } from '@/lib/generated-api';
import { useSpacePermissions } from '@/hooks/use-space-permission';

interface SpaceContextType {
  spaceId: string;
  role?: CollaborationSpaceResponseDtoCurrentUserRoleEnum;
  canManage: boolean;
  isOwner: boolean;
  isModerator: boolean;
  isLoading: boolean;
}

const SpaceContext = createContext<SpaceContextType | undefined>(undefined);

interface SpaceProviderProps {
  children: ReactNode;
  spaceId: string;
}

export function SpaceProvider({ children, spaceId }: SpaceProviderProps) {
  const permissions = useSpacePermissions(spaceId);

  const value: SpaceContextType = {
    spaceId,
    role: permissions.role,
    canManage: permissions.canManage,
    isOwner: permissions.isOwner,
    isModerator: !!(permissions.role === 'MODERATOR'),
    isLoading: permissions.isLoading,
  };

  return <SpaceContext.Provider value={value}>{children}</SpaceContext.Provider>;
}

export function useCurrentSpace() {
  const context = useContext(SpaceContext);
  if (context === undefined) {
    throw new Error('useCurrentSpace must be used within a SpaceProvider');
  }
  return context;
}
