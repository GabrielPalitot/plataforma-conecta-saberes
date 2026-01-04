'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { commentsApi } from '@/common/api-client';
import toast from 'react-hot-toast';

export const useComments = (postId: string) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['comments', postId],
    queryFn: async () => {
      const res = await commentsApi.commentControllerGetComments({ postId });
      return res.data.data;
    },
    enabled: !!postId,
  });

  const createMutation = useMutation({
    mutationFn: (content: string) =>
      commentsApi.commentControllerCreateComment({
        postId,
        createCommentDto: { content },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', postId] });
    },
    onError: (error: any) => {
      if (error?.response?.status === 404) {
        toast.error('Post não encontrado');
      } else if (error?.response?.status === 403) {
        toast.error('Você não tem permissão para comentar neste post');
      } else {
        toast.error('Erro ao comentar');
      }
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (commentId: string) =>
      commentsApi.commentControllerDeleteComment({ id: commentId }),
    onSuccess: () => {
      toast.success('Comentário removido.');
      queryClient.invalidateQueries({ queryKey: ['comments', postId] });
    },
    onError: () => toast.error('Erro ao remover comentário.'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, content }: { id: string; content: string }) =>
      commentsApi.commentControllerUpdateComment({
        id,
        updateCommentDto: { content },
      }),
    onSuccess: () => {
      toast.success('Comentário atualizado.');
      queryClient.invalidateQueries({ queryKey: ['comments', postId] });
    },
    onError: () => toast.error('Erro ao editar comentário.'),
  });

  return {
    comments: query.data || [],
    isLoading: query.isLoading,
    addComment: createMutation.mutateAsync,
    isAdding: createMutation.isPending,
    deleteComment: deleteMutation.mutateAsync,
    updateComment: updateMutation.mutateAsync,
  };
};
