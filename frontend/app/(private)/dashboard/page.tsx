'use client';

import { Box, Grid as Grid, Typography, CircularProgress, Link, Fab } from '@mui/material';
import { ActiveSpacesList } from '@/features/dashboard/ActiveSpacesList';
import { useAuth } from '@/hooks/use-auth'; // Para buscar o nome do professor
import { useDashboardQuery } from '@/features/dashboard/use-professor-data';
import { UpcomingEvents } from '@/features/dashboard/UpcomingEvents';
import { SummaryCard } from '@/features/dashboard/SummaryCard';
import { ExploreSpacesCard } from '@/features/dashboard/ExploreSpacesCard';
import { Add } from '@mui/icons-material';
import { paths } from '@/common/paths';
import { Header } from '@/components/layout/Header';

export default function DashboardPage() {
  const { user, isLoading: isAuthLoading } = useAuth();
  const { data: dashboardData, isLoading: isLoading, error: dashboardError } = useDashboardQuery();
  const spaces = dashboardData?.data.collaborationSpaces;
  const upComingEvents = dashboardData?.data.upComingEvents;
  const summary = dashboardData?.data.summary;
  if (isAuthLoading || isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (dashboardError) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" color="error">
          Não foi possível carregar o dashboard. Por favor, tente novamente mais tarde.
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Header />
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Olá, {user?.name || 'Professor'}!
        </Typography>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 7 }}>
            <ActiveSpacesList spaces={spaces || []} />
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <UpcomingEvents events={upComingEvents || []} />
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <ExploreSpacesCard />
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <SummaryCard
              spaces={summary?.totalSpaces}
              students={summary?.studentsNumber}
              eventsThisWeek={summary?.weekEventsNumber}
            />
          </Grid>
        </Grid>
      </Box>
      <Fab
        color="primary"
        aria-label="Novo Espaço"
        LinkComponent={Link}
        href={paths.spaces.create}
        sx={{
          position: 'fixed',
          bottom: 16,
          right: 16,
          display: { xs: 'flex', sm: 'none' },
        }}
      >
        <Add />
      </Fab>
    </Box>
  );
}
