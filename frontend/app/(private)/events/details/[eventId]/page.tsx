'use client';

import { useParams } from 'next/navigation';
import {
  Box,
  CircularProgress,
  Typography,
  Grid,
  Stack,
  Tabs,
  Tab,
  CardContent,
} from '@mui/material';
import { useEventDetails } from '@/features/events/hooks/use-event-details';
import { EventHeader } from '@/features/events/components/EventHeader';
import { EventPrimaryInfoCard } from '@/features/events/components/EventPrimaryInfoCard';
import { TabPanel } from '@/components/layout/TabPanel';
import { useMemo, useState } from 'react';
import { useSpaceDetails } from '@/features/spaces/hooks/use-spaces-query';
import OrganizerCard from '@/features/events/components/OrganizerCard';
import DaysUntilEvent from '@/features/events/components/DaysUntilEvent';
import GeneralInformation from '@/features/events/components/GeneralInformation';
import CustomCard from '@/components/ui/customCard';
import EventParticipantsTab from '@/features/events/components/EventParticipantsTab';
import {
  CollaborationSpaceResponseDtoCurrentUserRoleEnum as SpaceRole,
  UserResponseDtoUserRoleEnum as GlobalRole,
} from '@/lib/generated-api';
import { useAuth } from '@/hooks/use-auth';
import { EditEventModal } from '@/features/events/components/EditEventModal';
import ConfirmDialog from '@/components/ui/confirmDialog';
import { useEventMutations } from '@/features/events/hooks/use-event-mutations';

export default function EventDetailsPage() {
  const { user } = useAuth();
  const params = useParams();
  const eventId = params.eventId as string;

  const [activeTab, setActiveTab] = useState(0);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const { event, isLoading: isLoadingEvent, isError } = useEventDetails(eventId);
  const spaceId = event?.spaceId;
  const { space, isLoading: isLoadingSpace } = useSpaceDetails(spaceId ?? '');
  const { deleteEvent, isDeleting } = useEventMutations(spaceId);

  const isLoading = isLoadingEvent || (!!spaceId && isLoadingSpace);

  const canManage = useMemo(() => {
    if (!user || !event) return false;

    if (user.userRole === GlobalRole.Admin) return true;

    if (user.id === event.createdById) return true;

    if (space) {
      const role = space.currentUserRole;
      if (role === SpaceRole.Owner || role === SpaceRole.Moderator) {
        return true;
      }
    }
    return false;
  }, [user, event, space]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError || !event) {
    return (
      <Typography color="error" sx={{ p: 4 }}>
        Erro ao carregar os dados do evento.
      </Typography>
    );
  }

  return (
    <Box>
      <EventHeader
        onEdit={() => setIsEditModalOpen(true)}
        onDelete={() => setIsDeleteDialogOpen(true)}
        canManage={canManage}
      />

      <Box sx={{ p: { xs: 2, md: 4 } }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, lg: 8 }}>
            <Stack spacing={3}>
              <EventPrimaryInfoCard event={event} totalSpaceMembers={space?.membersCount || 0} />
              <CustomCard>
                <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs value={activeTab} onChange={handleTabChange}>
                      <Tab label="Participantes" />
                    </Tabs>
                  </Box>
                  <TabPanel value={activeTab} index={0}>
                    <EventParticipantsTab eventId={eventId} totalSpots={space?.membersCount} />
                  </TabPanel>
                </CardContent>
              </CustomCard>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, lg: 4 }}>
            <Stack spacing={3}>
              <DaysUntilEvent startDate={event.startTime} />
              <OrganizerCard organizer={event.creator} />
              <GeneralInformation
                eventType={event.eventType}
                participationStatus={event.myParticipationStatus}
              />
            </Stack>
          </Grid>
        </Grid>
      </Box>
      <EditEventModal
        open={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        event={event}
      />

      <ConfirmDialog
        open={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={() => deleteEvent(eventId)}
        title="Excluir Evento"
        description="Tem certeza que deseja excluir este evento? Esta ação não pode ser desfeita."
        confirmText="Excluir"
        variant="danger"
        isLoading={isDeleting}
      />
    </Box>
  );
}
