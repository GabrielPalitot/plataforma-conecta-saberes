'use client';

import { useMutation } from '@tanstack/react-query';
import { authApi } from '@/common/api-client';
import { useRouter } from 'next/navigation';
import { paths } from '@/common/paths';
import toast from 'react-hot-toast';
import { ForgotPasswordDto, ResetPasswordDto } from '@/lib/generated-api';

export const usePasswordRecovery = () => {
  const router = useRouter();

  const forgotMutation = useMutation({
    mutationFn: (data: ForgotPasswordDto) =>
      authApi.authControllerForgotPassword({ forgotPasswordDto: data }),
    onSuccess: () => {
      toast.success('Se o email existir, você receberá um link em breve.');
    },
    onError: () => toast.error('Erro ao solicitar recuperação.'),
  });

  const resetMutation = useMutation({
    mutationFn: (data: ResetPasswordDto) =>
      authApi.authControllerResetPassword({ resetPasswordDto: data }),
    onSuccess: () => {
      toast.success('Senha alterada com sucesso! Faça login.');
      router.push(paths.login);
    },
    onError: () => toast.error('Erro ao redefinir senha. O token pode ter expirado.'),
  });

  return {
    forgotPassword: forgotMutation.mutate,
    isForgotLoading: forgotMutation.isPending,
    resetPassword: resetMutation.mutate,
    isResetLoading: resetMutation.isPending,
  };
};
