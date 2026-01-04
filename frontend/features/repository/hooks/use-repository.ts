'use client';

import { useQuery } from '@tanstack/react-query';
import { resourcesApi } from '@/common/api-client';
import { ResourceResponseDtoStatusEnum } from '@/lib/generated-api';

interface UseRepositoryOptions {
  spaceId: string;
  currentCategoryId: string | null;
  search?: string;
  status?: ResourceResponseDtoStatusEnum;
  enabled?: boolean;
}

export const useRepository = ({
  spaceId,
  currentCategoryId,
  search,
  status = ResourceResponseDtoStatusEnum.Approved,
  enabled = true,
}: UseRepositoryOptions) => {
  const isModerationTab = status === ResourceResponseDtoStatusEnum.Pending;
  const isSearching = !!search && search.length > 0;
  const resourcesQuery = useQuery({
    queryKey: ['resources', spaceId, { categoryId: currentCategoryId, search, status }],
    queryFn: async () => {
      let categoryFilter: string | undefined = undefined;
      if (!isModerationTab && !isSearching) {
        categoryFilter = currentCategoryId ?? 'root';
      }

      const response = await resourcesApi.resourceControllerListResources({
        spaceId,
        categoryId: categoryFilter,
        search: search || undefined,
        status: status,
      });
      return response.data;
    },
    enabled: !!spaceId && enabled,
  });

  const categoriesQuery = useQuery({
    queryKey: ['resources', 'categories', spaceId],
    queryFn: async () => {
      const response = await resourcesApi.resourceControllerListCategories({ spaceId });
      return response.data;
    },
    enabled: !!spaceId && enabled,
  });

  return {
    resourcesData: resourcesQuery.data?.data,
    categories: categoriesQuery.data?.data || [],
    pendingCount: resourcesQuery.data?.data.totalResume.totalPending || 0,
    isLoading: resourcesQuery.isLoading || categoriesQuery.isLoading,
    isFetching: resourcesQuery.isFetching,
    isError: resourcesQuery.isError || categoriesQuery.isError,
    refetch: () => {
      resourcesQuery.refetch();
      categoriesQuery.refetch();
    },
  };
};
