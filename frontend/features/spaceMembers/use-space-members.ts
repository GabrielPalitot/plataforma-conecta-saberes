'use client';

import { useQuery } from '@tanstack/react-query';
import { spaceMembersApi } from '@/common/api-client';
import { keepPreviousData } from '@tanstack/react-query';

interface UseSpaceMembersOptions {
  spaceId: string;
  page: number;
  limit: number;
  search: string;
}

export const useSpaceMembers = ({ spaceId, page, limit, search }: UseSpaceMembersOptions) => {
  return useQuery({
    queryKey: ['spaceMembers', spaceId, { page, limit, search }],
    queryFn: async () => {
      const response = await spaceMembersApi.spaceMemberControllerFindMembersInSpace({
        spaceId,
        includeMember: true,
        page,
        limit,
        search: search || undefined,
      });
      return response.data.data;
    },
    placeholderData: keepPreviousData,
  });
};

export const useSpaceMemberStats = (spaceId: string) => {
  return useQuery({
    queryKey: ['spaceMembers', spaceId, 'stats'],
    queryFn: async () => {
      const response = await spaceMembersApi.spaceMemberControllerGetStats({
        spaceId,
      });
      return response.data.data;
    },
  });
};
