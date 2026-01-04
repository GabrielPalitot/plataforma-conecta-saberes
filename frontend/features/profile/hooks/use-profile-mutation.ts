'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { usersApi } from '@/common/api-client';
import toast from 'react-hot-toast';
import { AxiosError } from 'axios';
import { UpdateProfileDto } from '@/lib/generated-api';

export const useProfileMutations = () => {
    const queryClient = useQueryClient();

    const updateProfileMutation = useMutation({
        mutationFn: async (data: UpdateProfileDto) => {
            return usersApi.usersControllerUpdateProfile({ updateProfileDto: data }); 
        },
        onSuccess: () => {
            toast.success('Perfil atualizado com sucesso!');
            queryClient.invalidateQueries({ queryKey: ['auth', 'me'] });
        },
        onError: (error: unknown) => {
            const axiosError = error as AxiosError<{ data?: { message?: string | string[] } }>;
            const msg = axiosError.response?.data?.data?.message;
            const displayMsg = Array.isArray(msg) ? msg[0] : msg || 'Erro ao atualizar perfil.';
            toast.error(displayMsg);
        },
    });

    return {
        updateProfile: updateProfileMutation.mutate,
        isUpdating: updateProfileMutation.isPending,
    };
};