'use client';

import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  CircularProgress,
} from '@mui/material';
import { CategoryResponseDto } from '@/lib/generated-api';

interface MoveFileModalProps {
  open: boolean;
  onClose: () => void;
  categories: CategoryResponseDto[];
  currentCategoryId: string | null;
  onConfirm: (categoryId: string) => void;
  isLoading: boolean;
}

export function MoveFileModal({
  open,
  onClose,
  categories,
  currentCategoryId,
  onConfirm,
  isLoading,
}: MoveFileModalProps) {
  const [selectedId, setSelectedId] = useState(currentCategoryId || 'root');

  useEffect(() => {
    if (open) {
      setSelectedId(currentCategoryId || 'root');
    }
  }, [open, currentCategoryId]);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Mover para...</DialogTitle>
      <DialogContent>
        <TextField
          select
          label="Destino"
          fullWidth
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          margin="dense"
          variant="outlined"
        >
          <MenuItem value="root">
            <em>Raiz</em>
          </MenuItem>
          {categories.map((cat) => (
            <MenuItem key={cat.id} value={cat.id} disabled={cat.id === currentCategoryId}>
              {cat.name}
            </MenuItem>
          ))}
        </TextField>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isLoading} color="inherit">
          Cancelar
        </Button>
        <Button variant="contained" onClick={() => onConfirm(selectedId)} disabled={isLoading}>
          {isLoading ? <CircularProgress size={24} /> : 'Mover'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
