'use client';

import { useQuery } from '@tanstack/react-query';
import { spaceMembersApi } from '@/common/api-client';
import { AxiosError } from 'axios';

export const useSpaceRole = (spaceId: string) => {
  return useQuery({
    queryKey: ['spaceRole', spaceId],
    queryFn: async () => {
      const response = await spaceMembersApi.spaceMemberControllerGetMyRole({ spaceId });
      return response.data.data.role;
    },
    retry: (failureCount, error) => {
      if (
        error instanceof AxiosError &&
        (error.response?.status === 403 || error.response?.status === 404)
      ) {
        return false;
      }
      return failureCount < 2;
    },
    staleTime: 1000 * 60 * 5,
  });
};
