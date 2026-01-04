'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { authApi } from '@/common/api-client';
import { setToken } from '@/common/auth';
import { paths } from '@/common/paths';
import toast from 'react-hot-toast';
import { AxiosError } from 'axios';
import { SignInDto } from '@/lib/generated-api';

export const useLogin = () => {
  const router = useRouter();

  const loginMutation = useMutation({
    mutationFn: async (credentials: SignInDto) => {
      const response = await authApi.authControllerLogin({ signInDto: credentials });
      return response.data;
    },
    onSuccess: (data) => {
      const token = data.data.token;
      setToken(token);
      toast.success('Login realizado com sucesso! Redirecionando...');
      router.push(paths.dashboard);
    },
    onError: (error: unknown) => {
      let message = 'Ocorreu um erro inesperado. Tente novamente.';
      if (error instanceof AxiosError) {
        const status = error.response?.status;
        switch (status) {
          case 401:
            message = 'Senha incorreta. Verifique suas credenciais.';
            break;
          case 403:
            message = 'Usuário não verificado ou não ativo. Verifique o e-mail digitado.';
            break;
          case 404:
            message = 'Usuário não encontrado. Verifique o e-mail digitado.';
            break;
          case 400:
            message = 'Dados inválidos. Verifique o formato do e-mail.';
            break;
          case 422:
            message = 'Alguns dados do formulário não atendem ao pré-requisito de preenchimento';
            break;
          case 500:
            message = 'Erro no servidor. Tente novamente mais tarde.';
            break;
          default:
            message = 'Erro inesperado. Tente novamente mais tarde.';
            break;
        }
      }
      toast.error(message);
    },
  });

  return {
    login: loginMutation.mutate,
    isLoading: loginMutation.isPending,
    isError: loginMutation.isError,
    error: loginMutation.error,
  };
};
