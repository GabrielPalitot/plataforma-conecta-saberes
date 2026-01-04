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
  Typography,
} from '@mui/material';
import { UserResponseDto, UserResponseDtoUserRoleEnum } from '@/lib/generated-api';

interface ChangeRoleModalProps {
  open: boolean;
  onClose: () => void;
  user: UserResponseDto | null;
  onConfirm: (role: UserResponseDtoUserRoleEnum) => void;
  isLoading: boolean;
}

export function ChangeRoleModal({
  open,
  onClose,
  user,
  onConfirm,
  isLoading,
}: ChangeRoleModalProps) {
  const [role, setRole] = useState<UserResponseDtoUserRoleEnum>(
    UserResponseDtoUserRoleEnum.Student,
  );

  useEffect(() => {
    if (user && open) {
      setRole(user.userRole);
    }
  }, [user, open]);

  if (!user) return null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Alterar Papel</DialogTitle>
      <DialogContent>
        <Typography variant="body2" sx={{ mb: 2 }}>
          Alterando papel de <strong>{user.name}</strong>.
        </Typography>
        <TextField
          select
          label="Novo Papel"
          fullWidth
          value={role}
          onChange={(e) => setRole(e.target.value as UserResponseDtoUserRoleEnum)}
          variant="outlined"
        >
          <MenuItem value={UserResponseDtoUserRoleEnum.Student}>Aluno</MenuItem>
          <MenuItem value={UserResponseDtoUserRoleEnum.Professor}>Professor</MenuItem>
          <MenuItem value={UserResponseDtoUserRoleEnum.Admin}>Administrador</MenuItem>
        </TextField>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isLoading} color="inherit">
          Cancelar
        </Button>
        <Button variant="contained" onClick={() => onConfirm(role)} disabled={isLoading}>
          {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Salvar'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
