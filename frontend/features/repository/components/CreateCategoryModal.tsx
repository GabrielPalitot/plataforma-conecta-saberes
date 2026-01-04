'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  CircularProgress,
} from '@mui/material';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { resourcesApi } from '@/common/api-client';
import toast from 'react-hot-toast';

const schema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
});
type FormValues = z.infer<typeof schema>;

interface CreateCategoryModalProps {
  open: boolean;
  onClose: () => void;
  spaceId: string;
}

export function CreateCategoryModal({ open, onClose, spaceId }: CreateCategoryModalProps) {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const mutation = useMutation({
    mutationFn: (data: FormValues) =>
      resourcesApi.resourceControllerCreateCategory({
        spaceId,
        createCategoryDto: { name: data.name },
      }),
    onSuccess: () => {
      toast.success('Pasta criada!');
      queryClient.invalidateQueries({ queryKey: ['resources','categories', spaceId] });
      queryClient.invalidateQueries({ queryKey: ['resources', spaceId] });
      handleClose();
    },
    onError: () => toast.error('Erro ao criar pasta.'),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (data: FormValues) => mutation.mutate(data);

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>Nova Pasta</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Nome da Pasta"
            fullWidth
            {...register('name')}
            error={!!errors.name}
            helperText={errors.name?.message}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="inherit">
            Cancelar
          </Button>
          <Button type="submit" variant="contained" disabled={mutation.isPending}>
            {mutation.isPending ? <CircularProgress size={24} /> : 'Criar'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
