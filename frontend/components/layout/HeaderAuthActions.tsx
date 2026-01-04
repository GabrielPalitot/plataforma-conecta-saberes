'use client';

import {
  Box,
  Button,
  CircularProgress,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Switch,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import {
  DarkMode,
  LightMode,
  FormatSize,
  AdminPanelSettings
} from '@mui/icons-material';
import { paths } from '@/common/paths';
import { useAccessibility } from '@/features/accessibility/context/AccessibilityContext';
import PersonWithAvatarClickable from '../ui/personWithAvatarClickable';

type AuthUser = {
  name: string;
  email: string;
  userRole: 'PROFESSOR' | 'STUDENT' | 'ADMIN';
};

type HeaderAuthActionsProps = {
  isLoading: boolean;
  user: AuthUser | null | undefined;
  anchorEl: null | HTMLElement;
  handleMenu: (event: React.MouseEvent<HTMLElement>) => void;
  handleClose: () => void;
  handleLogout: () => void;
  handleAdminPanelAccess: () => void;
};

export default function HeaderAuthActions({
  isLoading,
  user,
  anchorEl,
  handleMenu,
  handleClose,
  handleLogout,
  handleAdminPanelAccess,
}: HeaderAuthActionsProps) {
  const { mode, toggleMode, fontSizeLevel, setFontSizeLevel } = useAccessibility();

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1.5, sm: 3, md: 7 } }}>
      {isLoading ? (
        <CircularProgress sx={{ color: 'text.primary' }} size={24} />
      ) : user ? (
        <Box sx={{ display: { xs: 'none', sm: 'flex' } }}>
          <PersonWithAvatarClickable user={user} />
        </Box>
      ) : (
        <Button color="inherit" href={paths.login}>
          Entrar
        </Button>
      )}

      <IconButton
        size="large"
        sx={{
          display: { xs: 'inline-flex', sm: 'none' },
          color: 'text.primary',
          borderRadius: 3,
        }}
        onClick={handleMenu}
      >
        <MenuIcon />
      </IconButton>

      <IconButton
        size="large"
        sx={{
          display: { xs: 'none', sm: 'inline-flex' },
          color: 'text.primary',
          borderRadius: 3,
        }}
        onClick={handleMenu}
      >
        <SettingsIcon />
      </IconButton>

      <Menu
        id="menu-appbar"
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{
          sx: { width: 320, mt: 1.5 },
        }}
      >
        {user && (
          <Box sx={{ px: 2, py: 1.5, display: { xs: 'block', sm: 'none' } }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              {user.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {user.email}
            </Typography>
            <Divider sx={{ mt: 1 }} />
          </Box>
        )}

        <Box sx={{ px: 2, py: 1 }}>
          <Typography variant="overline" color="text.secondary" fontWeight={700}>
            Aparência
          </Typography>

          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ mb: 2, mt: 1 }}
          >
            <Box display="flex" alignItems="center" gap={1.5}>
              {mode === 'dark' ? <DarkMode fontSize="small" /> : <LightMode fontSize="small" />}
              <Typography variant="body2">Modo Escuro</Typography>
            </Box>
            <Switch
              checked={mode === 'dark'}
              onChange={toggleMode}
              size="small"
              color="primary"
            />
          </Stack>

          <Stack spacing={1}>
            <Box display="flex" alignItems="center" gap={1.5}>
              <FormatSize fontSize="small" />
              <Typography variant="body2">Tamanho do Texto</Typography>
            </Box>

            <ToggleButtonGroup
              value={fontSizeLevel}
              exclusive
              onChange={(_, newSize) => {
                if (newSize) setFontSizeLevel(newSize);
              }}
              fullWidth
              size="small"
              sx={{ height: 32 }}
            >
              <ToggleButton value="small">A-</ToggleButton>
              <ToggleButton value="medium">Padrão</ToggleButton>
              <ToggleButton value="large">A+</ToggleButton>
            </ToggleButtonGroup>
          </Stack>
        </Box>

        <Divider />

        {user && user.userRole === 'ADMIN' && (
          <MenuItem onClick={handleAdminPanelAccess} sx={{ py: 1.5 }}>
            <AdminPanelSettings fontSize="small" sx={{ mr: 2, color: 'text.secondary' }} />
            Painel Administrativo
          </MenuItem>
        )}

        <MenuItem onClick={handleLogout} sx={{ py: 1.5, color: 'error.main' }}>
          <LogoutIcon fontSize="small" sx={{ mr: 2 }} />
          Sair
        </MenuItem>
      </Menu>
    </Box>
  );
}