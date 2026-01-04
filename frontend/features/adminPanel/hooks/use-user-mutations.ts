'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { usersApi } from '@/common/api-client';
import toast from 'react-hot-toast';
import { UserResponseDtoUserRoleEnum } from '@/lib/generated-api';

export const useUserMutations = () => {
  const queryClient = useQueryClient();

  const invalidateUsers = () => {
    queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
  };

  const toggleStatusMutation = useMutation({
    mutationFn: async ({ id, isActive }: { id: string; isActive: boolean }) => {
      return usersApi.usersControllerUpdateUser({
        id,
        updateUserDto: { isActive },
      });
    },
    onSuccess: (_, variables) => {
      const status = variables.isActive ? 'ativado' : 'desativado';
      toast.success(`Usuário ${status} com sucesso!`);
      invalidateUsers();
    },
    onError: () => toast.error('Erro ao alterar status do usuário.'),
  });

  const changeRoleMutation = useMutation({
    mutationFn: async ({ id, role }: { id: string; role: UserResponseDtoUserRoleEnum }) => {
      return usersApi.usersControllerUpdateUser({
        id,
        updateUserDto: { userRole: role },
      });
    },
    onSuccess: () => {
      toast.success('Papel do usuário atualizado!');
      invalidateUsers();
    },
    onError: () => toast.error('Erro ao alterar papel.'),
  });

  return {
    toggleStatus: toggleStatusMutation.mutate,
    isToggling: toggleStatusMutation.isPending,

    changeRole: changeRoleMutation.mutate,
    isChangingRole: changeRoleMutation.isPending,
  };
};
