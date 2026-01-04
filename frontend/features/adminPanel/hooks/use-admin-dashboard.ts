'use client';

import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '@/common/api-client';

export const useAdminDashboardSummary = () => {
  return useQuery({
    queryKey: ['admin', 'dashboardSummary'],
    queryFn: async () => {
      const response = await dashboardApi.dashboardControllerGetAdminDashboardSummary();
      return response.data.data;
    },
    staleTime: 1000 * 60 * 5,
  });
};
