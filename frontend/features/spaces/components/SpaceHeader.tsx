'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  AppBar,
  Box,
  Button,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import {
  Group as GroupIcon,
  Settings as SettingsIcon,
  Edit as EditIcon,
  Menu as MenuIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import { CollaborationSpaceResponseDto } from '@/lib/generated-api';
import BackButton from '@/components/ui/backButton';
import CustomTitle from '@/components/ui/customTitle';
import { paths } from '@/common/paths';
import { CollaborationSpaceResponseDtoCurrentUserRoleEnum as SpaceRole } from '@/lib/generated-api';
import { useAuth } from '@/hooks/use-auth';

interface SpaceHeaderProps {
  space: CollaborationSpaceResponseDto;
  onDelete: () => void;
}

export default function SpaceHeader({ space, onDelete }: SpaceHeaderProps) {
  const router = useRouter();
  const { user } = useAuth();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const isMenuOpen = Boolean(anchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const subtitle = [space.discipline?.course?.name, space.creator?.name]
    .filter(Boolean)
    .join(' - ');

  const canDelete = space.currentUserRole === SpaceRole.Owner || user?.userRole === 'ADMIN';

  const canEdit =
    space.currentUserRole === SpaceRole.Owner ||
    space.currentUserRole === SpaceRole.Moderator ||
    user?.userRole === 'ADMIN';

  const membersText = space.membersCount === 1 ? '1 membro' : `${space.membersCount || 0} membros`;

  return (
    <AppBar
      position="sticky"
      sx={{
        zIndex: (theme) => theme.zIndex.appBar,
        bgcolor: 'background.paper',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      }}
    >
      <Toolbar sx={{ px: { xs: 1, sm: 2 }, py: 1 }}>
        <Stack direction="row" alignItems="center" spacing={2} width="100%">
          <BackButton />

          <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
            <CustomTitle
              title={space.spaceName}
              sx={{
                color: 'text.primary',
                fontWeight: 600,
                fontSize: { xs: '1.1rem', sm: '1.5rem' },
              }}
            />
            <Typography variant="body2" color="text.secondary" noWrap>
              {subtitle}
            </Typography>
          </Stack>

          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{ display: { xs: 'none', sm: 'flex' } }}
          >
            <Button
              variant="outlined"
              color="primary"
              size="small"
              startIcon={<GroupIcon />}
              onClick={() => router.push(`/spaces/details/${space.id}/members`)}
            >
              {membersText}
            </Button>
            <Tooltip title="Configurações do Espaço">
              <IconButton onClick={handleMenuOpen}>
                <SettingsIcon />
              </IconButton>
            </Tooltip>
          </Stack>

          <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
            <Tooltip title="Mais opções">
              <IconButton onClick={handleMenuOpen}>
                <MenuIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Stack>
      </Toolbar>

      <Menu anchorEl={anchorEl} open={isMenuOpen} onClose={handleMenuClose}>
        <MenuItem
          onClick={() => {
            handleMenuClose();
            router.push(paths.spaces.members(space.id));
          }}
          sx={{ display: { xs: 'flex', sm: 'none' } }}
        >
          <GroupIcon sx={{ mr: 1.5 }} />
          Ver Membros ({space.membersCount || 0})
        </MenuItem>
        {canEdit && (
          <MenuItem
            onClick={() => {
              handleMenuClose();
              router.push(paths.spaces.edit(space.id));
            }}
          >
            <ListItemIcon>
              <EditIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Editar Espaço</ListItemText>
          </MenuItem>
        )}

        {canDelete && (
          <MenuItem
            onClick={() => {
              handleMenuClose();
              onDelete(); // Chama a função passada pelo pai
            }}
            sx={{ color: 'error.main' }}
          >
            <ListItemIcon>
              <DeleteIcon fontSize="small" color="error" />
            </ListItemIcon>
            <ListItemText>Excluir Espaço</ListItemText>
          </MenuItem>
        )}
      </Menu>
    </AppBar>
  );
}
