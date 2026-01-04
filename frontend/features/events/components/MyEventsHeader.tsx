'use client';
import { AppBar, Stack, Toolbar } from '@mui/material';
import BackButton from '@/components/ui/backButton';
import CustomTitle from '@/components/ui/customTitle';

export default function MyEventsHeader() {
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
          <BackButton useHistory />
          <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
            <CustomTitle
              title="Eventos Disponíveis"
              sx={{
                color: 'text.primary',
                fontWeight: 600,
                fontSize: { xs: '1.1rem', sm: '1.5rem' },
              }}
            />
          </Stack>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
