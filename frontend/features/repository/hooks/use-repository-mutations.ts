'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { resourcesApi } from '@/common/api-client';
import { ResourceResponseDtoStatusEnum } from '@/lib/generated-api';
import toast from 'react-hot-toast';
import { AxiosError } from 'axios';

interface BackendErrorResponse {
  data: {
    message: string | string[];
    errorMessage?: string;
    status?: number;
  };
}

export const useRepositoryMutations = (spaceId: string) => {
  const queryClient = useQueryClient();

  const invalidateRepo = () => {
    queryClient.invalidateQueries({ queryKey: ['resources'] });
    queryClient.invalidateQueries({ queryKey: ['categories', spaceId] });
  };

  const handleMutationError = (error: unknown, defaultMessage: string) => {
    if (error instanceof AxiosError) {
      const responseData = error.response?.data as BackendErrorResponse;

      if (error.response?.status === 403) {
        toast.error('Sem permissão: Apenas moderadores podem fazer isso.');
        return;
      }

      const serverMessage = responseData?.data?.message;

      if (serverMessage) {
        const msg = Array.isArray(serverMessage) ? serverMessage[0] : serverMessage;
        toast.error(msg);
        return;
      }
    }

    toast.error(defaultMessage);
  };

  const renameMutation = useMutation({
    mutationFn: async ({ id, name, type }: { id: string; name: string; type: 'file' | 'cat' }) => {
      if (type === 'cat') {
        return resourcesApi.resourceControllerUpdateCategory({
          categoryId: id,
          updateCategoryDto: { name },
        });
      } else {
        return resourcesApi.resourceControllerUpdateResource({
          resourceId: id,
          updateResourceDto: { originalName: name },
        });
      }
    },
    onSuccess: () => {
      toast.success('Renomeado com sucesso!');
      invalidateRepo();
    },
    onError: (error) => handleMutationError(error, 'Erro ao renomear item.'),
  });

  const deleteMutation = useMutation({
    mutationFn: async ({ id, type }: { id: string; type: 'file' | 'cat' }) => {
      if (type === 'cat') {
        return resourcesApi.resourceControllerDeleteCategory({ categoryId: id });
      } else {
        return resourcesApi.resourceControllerDeleteResource({ resourceId: id });
      }
    },
    onSuccess: (_, variables) => {
      toast.success(variables.type === 'cat' ? 'Pasta excluída!' : 'Arquivo excluído!');
      invalidateRepo();
    },
    onError: (error) => handleMutationError(error, 'Erro ao excluir item.'),
  });

  const moveMutation = useMutation({
    mutationFn: async ({ fileId, categoryId }: { fileId: string; categoryId: string }) => {
      return resourcesApi.resourceControllerMoveResource({
        resourceId: fileId,
        moveResourceDto: { categoryId },
      });
    },
    onSuccess: () => {
      toast.success('Arquivo movido!');
      invalidateRepo();
    },
    onError: (error) => handleMutationError(error, 'Erro ao mover arquivo.'),
  });

  const restrictMutation = useMutation({
    mutationFn: async (id: string) => {
      return resourcesApi.resourceControllerUpdateResource({
        resourceId: id,
        updateResourceDto: { status: ResourceResponseDtoStatusEnum.Pending },
      });
    },
    onSuccess: () => {
      toast.success('Arquivo movido para pendentes.');
      invalidateRepo();
    },
    onError: (error) => handleMutationError(error, 'Erro ao restringir arquivo.'),
  });

  const approveMutation = useMutation({
    mutationFn: (resourceId: string) =>
      resourcesApi.resourceControllerApproveResource({ resourceId }),
    onSuccess: () => {
      toast.success('Arquivo aprovado!');
      invalidateRepo();
    },
    onError: (error) => handleMutationError(error, 'Erro ao aprovar arquivo.'),
  });

  return {
    rename: renameMutation.mutate,
    isRenaming: renameMutation.isPending,

    remove: deleteMutation.mutate,
    isDeleting: deleteMutation.isPending,

    move: moveMutation.mutate,
    isMoving: moveMutation.isPending,

    restrict: restrictMutation.mutate,
    isRestricting: restrictMutation.isPending,

    approve: approveMutation.mutate,
    isApproving: approveMutation.isPending,
  };
};
