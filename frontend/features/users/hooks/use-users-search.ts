'use client';

import { useQuery } from '@tanstack/react-query';
import { usersApi } from '@/common/api-client';
import { useDebounce } from '@/hooks/use-debounce';
import { useState } from 'react';

export const useUsersSearch = (excludeSpaceId?: string, enabled: boolean = true) => {
  const [inputValue, setInputValue] = useState('');
  const debouncedSearch = useDebounce(inputValue, 500);

  const query = useQuery({
    queryKey: ['users', 'search', debouncedSearch, excludeSpaceId],
    queryFn: async () => {

      const response = await usersApi.usersControllerFindAllUsers({
        search: debouncedSearch || undefined,
        excludeSpaceId: excludeSpaceId,
        limit: 20,
      });
      const result = response.data.data.data;
      return result;
    },
    enabled: enabled,
    staleTime: 1000 * 60,
  });

  return {
    users: query.data || [],
    isLoading: query.isLoading,
    inputValue,
    setInputValue,
  };
};
