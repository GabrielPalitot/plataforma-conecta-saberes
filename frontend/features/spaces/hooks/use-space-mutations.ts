import { collaborationSpacesApi } from '@/common/api-client';
import { paths } from '@/common/paths';
import { AxiosError } from 'axios';
import toast from 'react-hot-toast';
import { CreateSpaceFormValues } from '../schema/spaceForm';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { CollaborationSpaceUpdateDto } from '@/lib/generated-api';

export const useSpaceMutations = (spaceId?: string) => {
  const router = useRouter();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const createSpaceMutation = useMutation({
    mutationFn: async (data: CreateSpaceFormValues) => {
      if (!user?.id) {
        throw new Error('Usuário não autenticado.');
      }

      const { courseId, ...apiData } = data;

      return collaborationSpacesApi.collaborationSpaceControllerCreateCollaborationSpace({
        collaborationSpaceCreateDto: {
          ...apiData,
          creatorId: user.id,
        },
      });
    },
    onSuccess: () => {
      toast.success('Espaço criado com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['professor', 'activeSpaces'] });
      queryClient.invalidateQueries({ queryKey: ['collaborationSpaces'] });

      router.push(paths.dashboard);
    },
    onError: (error: unknown) => {
      const axiosError = error as AxiosError<{ data?: { message?: string | string[] } }>;
      const msg = axiosError.response?.data?.data?.message;
      const displayMsg = Array.isArray(msg) ? msg[0] : msg || 'Erro ao criar espaço.';
      toast.error(displayMsg);
    },
  });

  const updateSpaceMutation = useMutation({
    mutationFn: async (data: CollaborationSpaceUpdateDto) => {
      if (!spaceId) throw new Error('ID do espaço é necessário para edição');

      return collaborationSpacesApi.collaborationSpaceControllerUpdateCollaborationSpace({
        id: spaceId,
        collaborationSpaceUpdateDto: data,
      });
    },
    onSuccess: () => {
      toast.success('Espaço atualizado com sucesso');
      if (spaceId) {
        queryClient.invalidateQueries({ queryKey: ['spaceDetails', spaceId] });
      }
      queryClient.invalidateQueries({ queryKey: ['collaborationSpaces'] });

      router.push(paths.spaces.details(spaceId!));
    },
    onError: (error: unknown) => {
      const axiosError = error as AxiosError<{ data?: { message?: string | string[] } }>;
      const msg = axiosError.response?.data?.data?.message;
      const displayMsg = Array.isArray(msg) ? msg[0] : msg || 'Erro ao atualizar espaço.';
      toast.error(displayMsg);
    },
  });

  const deleteSpaceMutation = useMutation({
    mutationFn: async (id: string) => {
      return collaborationSpacesApi.collaborationSpaceControllerDeleteSpace({
        spaceId: id,
      });
    },
    onSuccess: () => {
      toast.success('Espaço excluído com sucesso.');
      queryClient.invalidateQueries({ queryKey: ['collaborationSpaces'] });
      queryClient.invalidateQueries({ queryKey: ['professor', 'activeSpaces'] });
      router.push(paths.dashboard);
    },
    onError: (error: unknown) => {
      const axiosError = error as AxiosError<{ data?: { message?: string | string[] } }>;
      const msg = axiosError.response?.data?.data?.message;
      const displayMsg = Array.isArray(msg) ? msg[0] : msg || 'Erro ao excluir o espaço.';
      toast.error(displayMsg);
    },
  });

  return {
    createSpace: createSpaceMutation.mutate,
    isCreating: createSpaceMutation.isPending,
    createError: createSpaceMutation.error,

    updateSpace: updateSpaceMutation.mutate,
    isUpdating: updateSpaceMutation.isPending,

    deleteSpace: deleteSpaceMutation.mutate,
    isDeleting: deleteSpaceMutation.isPending,
  };
};
