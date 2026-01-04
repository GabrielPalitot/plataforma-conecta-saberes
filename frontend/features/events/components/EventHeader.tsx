'use client';

import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { MoreVert as MoreVertIcon, Edit, Delete } from '@mui/icons-material';
import BackButton from '@/components/ui/backButton';

interface EventHeaderProps {
  onEdit: () => void;
  onDelete: () => void;
  canManage: boolean;
}

export function EventHeader({ onEdit, onDelete, canManage }: EventHeaderProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar position="sticky" sx={{ bgcolor: 'background.paper', boxShadow: 1 }}>
      <Toolbar>
        <BackButton useHistory />
        <Typography variant="h6" component="h1" color="text.primary" sx={{ flexGrow: 1, ml: 2 }}>
          Detalhes do Evento
        </Typography>

        {canManage && (
          <>
            <IconButton color="inherit" onClick={handleMenuOpen} sx={{ color: 'text.primary' }}>
              <MoreVertIcon />
            </IconButton>
            <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
              <MenuItem
                onClick={() => {
                  handleClose();
                  onEdit();
                }}
              >
                <ListItemIcon>
                  <Edit fontSize="small" />
                </ListItemIcon>
                <ListItemText>Editar</ListItemText>
              </MenuItem>
              <MenuItem
                onClick={() => {
                  handleClose();
                  onDelete();
                }}
                sx={{ color: 'error.main' }}
              >
                <ListItemIcon>
                  <Delete fontSize="small" color="error" />
                </ListItemIcon>
                <ListItemText>Excluir</ListItemText>
              </MenuItem>
            </Menu>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}
