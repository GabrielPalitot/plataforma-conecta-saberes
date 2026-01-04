'use client';

import { useSpaceRole } from '@/features/spaces/hooks/use-space-role';
import { useAuth } from '@/hooks/use-auth';
import {
  CollaborationSpaceResponseDtoCurrentUserRoleEnum as SpaceRole,
  UserResponseDtoUserRoleEnum as GlobalRole,
} from '@/lib/generated-api';

export const useSpacePermissions = (spaceId: string) => {
  const { user } = useAuth();
  const { data: role, isLoading } = useSpaceRole(spaceId);

  const isGlobalAdmin = user?.userRole === GlobalRole.Admin;
  const isOwner = role === SpaceRole.Owner;
  const isModerator = role === SpaceRole.Moderator;

  const canManage = isGlobalAdmin || isOwner || isModerator;
  const canView = isGlobalAdmin || !!role;

  return {
    role,
    isLoading,
    canManage,
    canView,
    isOwner,
    isGlobalAdmin,
  };
};
