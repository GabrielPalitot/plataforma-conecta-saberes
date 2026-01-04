'use client';

import HeaderLogo from '@/components/layout/HeaderLogo';
import BackButton from '@/components/ui/backButton';
import { AppBar, Stack } from '@mui/material';

export default function HeaderAdminPanel() {
  return (
    <AppBar
      position="sticky"
      sx={{
        zIndex: (theme) => theme.zIndex.appBar,
        bgcolor: 'background.paper',
        minHeight: { xs: 64, sm: 88 },
        height: 'auto',
        justifyContent: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        py: 1,
      }}
    >
      <Stack direction="row" alignItems="center" spacing={4}>
        <BackButton />
        <HeaderLogo headerTitle="PAINEL ADMINISTRATIVO" />
      </Stack>
    </AppBar>
  );
}
