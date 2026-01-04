'use client';

import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import { useAuth } from '@/hooks/use-auth';
import HeaderLogo from './HeaderLogo';
import HeaderAuthActions from './HeaderAuthActions';
import { useRouter } from 'next/navigation';
import { paths } from '@/common/paths';

export function Header() {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const badgeContent =
    user?.userRole === 'PROFESSOR'
      ? 'Professor'
      : user?.userRole === 'STUDENT'
        ? 'Aluno'
        : user?.userRole === 'ADMIN'
          ? 'Admin'
          : '';

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();
    logout();
  };

  const handleAdminPanelAccess = () => {
    handleClose();
    router.push(paths.admin.panel);
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        zIndex: (theme) => theme.zIndex.appBar,
        bgcolor: 'background.paper',
        height: { xs: 64, sm: 88 },
        justifyContent: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      }}
    >
      <Toolbar
        sx={{
          gap: { xs: 1.5, sm: 2 },
          flexWrap: { xs: 'wrap', sm: 'nowrap' },
          px: { xs: 0, sm: 2 },
        }}
      >
        <HeaderLogo headerTitle="UFC CONECTA SABERES" badgeContent={badgeContent} />

        <Box sx={{ flexGrow: 1 }} />


        <HeaderAuthActions
          isLoading={isLoading}
          user={user}
          anchorEl={anchorEl}
          handleMenu={handleMenu}
          handleClose={handleClose}
          handleLogout={handleLogout}
          handleAdminPanelAccess={handleAdminPanelAccess}
        />
      </Toolbar>
    </AppBar>
  );
}
