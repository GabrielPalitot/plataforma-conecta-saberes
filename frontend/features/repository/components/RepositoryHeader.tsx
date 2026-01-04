'use client';

import { AppBar, Toolbar, Stack, Typography } from '@mui/material';
import BackButton from '@/components/ui/backButton';

export function RepositoryHeader() {
  return (
    <AppBar
      position="sticky"
      sx={{
        zIndex: (theme) => theme.zIndex.appBar,
        bgcolor: 'background.paper',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        top: 0,
      }}
    >
      <Toolbar sx={{ px: { xs: 1, sm: 2 }, py: 1 }}>
        <Stack direction="row" alignItems="center" spacing={2} width="100%">
          <BackButton useHistory />

          <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography
              variant="h5"
              component="h1"
              fontWeight="bold"
              color="text.primary"
              sx={{ fontSize: { xs: '1.1rem', sm: '1.5rem' } }}
            >
              Repositório de Conteúdo
            </Typography>
            <Typography variant="body2" color="text.secondary" noWrap>
              Gerencie os arquivos e materiais do espaço
            </Typography>
          </Stack>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
