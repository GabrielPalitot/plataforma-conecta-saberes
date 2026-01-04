'use client';

import {
  Box,
  Card,
  CardContent,
  Chip,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Typography,
} from '@mui/material';
import { Delete, Edit, Folder, MoreVert } from '@mui/icons-material';
import { CategoryResponseDto } from '@/lib/generated-api';
import { useState } from 'react';

interface CategoryCardProps {
  category: CategoryResponseDto;
  onClick: () => void;
  onRename: (category: CategoryResponseDto) => void;
  onDelete: (category: CategoryResponseDto) => void;
}

export function CategoryCard({ category, onClick, onRename, onDelete }: CategoryCardProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: 2,
        '&:hover': { borderColor: 'primary.main' },
        cursor: 'pointer',
      }}
      onClick={onClick}
    >
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Stack direction="row" spacing={2} alignItems="center">
            <Folder sx={{ fontSize: 40, color: 'warning.light' }} />
            <Box>
              <Typography variant="subtitle1" fontWeight={600} noWrap>
                {category.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {category.resourceCount} itens
              </Typography>
            </Box>
          </Stack>
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              handleMenuClick(e);
            }}
          >
            <MoreVert fontSize="small" />
          </IconButton>
        </Stack>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mt={2}>
          <Chip
            label="Categoria"
            size="small"
            sx={{
              bgcolor: 'warning.light',
              color: 'warning.dark',
              fontWeight: 600,
              fontSize: '0.7rem',
              height: 20,
            }}
          />
          <Typography variant="caption" color="text.secondary">
            {category.updatedAt}
          </Typography>
        </Stack>
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          onClick={(e) => e.stopPropagation()}
        >
          <MenuItem
            onClick={() => {
              handleClose();
              onRename(category);
            }}
          >
            <ListItemIcon>
              <Edit fontSize="small" />
            </ListItemIcon>
            <ListItemText>Renomear</ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleClose();
              onDelete(category);
            }}
            sx={{ color: 'error.main' }}
          >
            <ListItemIcon>
              <Delete fontSize="small" color="error" />
            </ListItemIcon>
            <ListItemText>Excluir</ListItemText>
          </MenuItem>
        </Menu>
      </CardContent>
    </Card>
  );
}
