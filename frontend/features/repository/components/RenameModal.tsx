'use client';

import { useEffect } from 'react';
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

const schema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
});

interface RenameModalProps {
  open: boolean;
  onClose: () => void;
  initialName: string;
  onConfirm: (newName: string) => void;
  isLoading: boolean;
  title: string;
}

export function RenameModal({
  open,
  onClose,
  initialName,
  onConfirm,
  isLoading,
  title,
}: RenameModalProps) {
  const { register, handleSubmit, setValue } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: initialName },
  });

  useEffect(() => {
    if (open) setValue('name', initialName);
  }, [open, initialName, setValue]);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <form onSubmit={handleSubmit((data) => onConfirm(data.name))}>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          <TextField autoFocus margin="dense" label="Nome" fullWidth {...register('name')} />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={isLoading}>
            Cancelar
          </Button>
          <Button type="submit" variant="contained" disabled={isLoading}>
            {isLoading ? <CircularProgress size={24} /> : 'Salvar'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
