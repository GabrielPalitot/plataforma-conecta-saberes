'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import { collaborationSpacesApi } from '@/common/api-client';
import { toast } from 'react-hot-toast';
import { WallPostCreateDto } from '@/lib/generated-api';

export const useWallPosts = (spaceId: string) => {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const limit = 5;

  const query = useQuery({
    queryKey: ['wallPosts', spaceId, page],
    queryFn: async () => {
      const response =
        await collaborationSpacesApi.collaborationSpaceControllerFindWallPostsForSpace({
          spaceId,
          includeCreator: true,
          includeAttachments: true,
          page,
          limit,
        });
      return response.data;
    },
    enabled: !!spaceId,
    placeholderData: keepPreviousData,
  });

  const createMutation = useMutation({
    mutationFn: (data: WallPostCreateDto) =>
      collaborationSpacesApi.collaborationSpaceControllerAddWallPost({
        id: spaceId,
        wallPostCreateDto: data,
      }),
    onSuccess: () => {
      toast.success('Post publicado!');
      queryClient.invalidateQueries({ queryKey: ['wallPosts', spaceId] });
      setPage(1);
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.data?.message || 'Erro ao publicar post.');
    },
  });

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  return {
    posts: query.data?.data.data || [],
    totalPages: query.data?.data.totalPages || 1,
    totalCount: query.data?.data.total || 0,
    page,
    isLoading: query.isLoading,
    isError: query.isError,
    isFetching: query.isFetching,
    handlePageChange,
    createPost: createMutation.mutate,
    isCreating: createMutation.isPending,
  };
};
