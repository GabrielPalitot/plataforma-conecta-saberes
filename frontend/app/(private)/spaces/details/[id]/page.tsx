'use client';

import { TabPanel } from '@/components/layout/TabPanel';
import TabsPanel from '@/components/ui/tabsPanel';
import MuralTab from '@/features/spaces/components/MuralTab';
import AboutTab from '@/features/spaces/components/AboutTab';
import EventList from '@/features/spaces/components/EventList';
import SpaceActions from '@/features/spaces/components/SpaceActions';
import SpaceHeader from '@/features/spaces/components/SpaceHeader';
import UpcomingEventsSidebar from '@/features/spaces/components/UpcomingEventsSidebar';
import { useSpaceDetails } from '@/features/spaces/hooks/use-spaces-query';
import { Box, CircularProgress, Grid, Stack } from '@mui/material';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useSpaceMutations } from '@/features/spaces/hooks/use-space-mutations';
import ConfirmDialog from '@/components/ui/confirmDialog';
import ResourceNotFound from '@/features/spaces/components/ResourceNotFound';
import AccessDenied from '@/features/auth/components/AcessDenied';

export default function SpaceDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const spaceId = params.id as string;
  const [activeTab, setActiveTab] = useState(0);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const { space, upcomingEvents, isLoading, isError, error } = useSpaceDetails(spaceId);
  const { deleteSpace, isDeleting } = useSpaceMutations(spaceId);
  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError || !space) {
    const status = (error as any)?.response?.status;

    if (status === 404) {
      return <ResourceNotFound message="Espaço não encontrado." />;
    }
    if (status === 403) {
      return <AccessDenied message="Você não tem permissão para ver os detalhes deste espaço." />;
    }

    return (
      <ResourceNotFound
        message="Erro ao carregar os dados do espaço. Tente recarregar a página."
        backLabel="Recarregar"
        backUrl=""
      />
    );
  }

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    if (newValue === 3) {
      router.push(`/spaces/details/${spaceId}/repository`);
      return;
    }
    setActiveTab(newValue);
  };

  return (
    <>
      <SpaceHeader space={space} onDelete={() => setIsDeleteDialogOpen(true)} />
      <Box sx={{ p: { xs: 2, md: 4 } }}>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={4}>
              <TabsPanel
                value={activeTab}
                handleChange={handleTabChange}
                tabs={[
                  { label: 'Mural', id: 'mural' },
                  { label: 'Eventos', id: 'eventos' },
                  { label: 'Sobre', id: 'sobre' },
                  { label: 'Repositório', id: 'repositorio' },
                ]}
              />
              <TabPanel value={activeTab} index={0}>
                <MuralTab spaceId={spaceId} />
              </TabPanel>
              <TabPanel value={activeTab} index={1}>
                <EventList spaceId={spaceId} />
              </TabPanel>
              <TabPanel value={activeTab} index={2}>
                <AboutTab space={space} spaceId={spaceId} />
              </TabPanel>
              <TabPanel value={activeTab} index={3}>
                <Box sx={{ p: 4, textAlign: 'center' }}>
                  <CircularProgress />
                </Box>
              </TabPanel>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Stack spacing={4}>
              {upcomingEvents && <UpcomingEventsSidebar events={upcomingEvents} />}
              <SpaceActions spaceId={spaceId} />
            </Stack>
          </Grid>
        </Grid>
      </Box>
      <ConfirmDialog
        open={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        title="Excluir Espaço de Colaboração?"
        description="Tem certeza que deseja excluir este espaço? Todos os arquivos, eventos e mensagens serão apagados permanentemente. Esta ação não pode ser desfeita."
        confirmText="Excluir Permanentemente"
        variant="danger"
        onConfirm={() => deleteSpace(spaceId)}
        isLoading={isDeleting}
      />
    </>
  );
}
