import { Button, CardContent, Stack, Typography } from '@mui/material';
import CustomCard from '../../../components/ui/customCard';
import CustomTitle from '@/components/ui/customTitle';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { Bolt, People } from '@mui/icons-material';
import { useState } from 'react';
import { CreateEventModal } from '../../events/components/CreateEventModal';
import { InviteMemberModal } from './InviteMemberModal';
import { useCurrentSpace } from '../context/SpaceContext';

export default function SpaceActions({ spaceId }: { spaceId: string }) {
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  const { canManage } = useCurrentSpace();

  const canManageEvents = canManage;

  const canInviteMembers = canManage;

  return (
    <>
      <CustomCard>
        <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Bolt sx={{ color: 'default' }} />
            <CustomTitle title="Ações do Espaço" />
          </Stack>

          <Stack spacing={1.5}>
            <Button
              variant="contained"
              startIcon={<CalendarTodayIcon sx={{ color: 'text.primary' }} />}
              onClick={() => setIsEventModalOpen(true)}
              sx={{
                backgroundColor: 'background.paper',
                textTransform: 'none',
                borderRadius: 2,
                alignItems: 'center',
                justifyContent: 'flex-start',
                px: 3,
                py: 1.5,
              }}
              disabled={!canManageEvents}
            >
              <Typography color="text.primary" sx={{}}>
                Criar Evento
              </Typography>
            </Button>
            <Button
              variant="contained"
              startIcon={<People sx={{ color: 'text.primary' }} />}
              onClick={() => setIsInviteModalOpen(true)}
              sx={{
                backgroundColor: 'background.paper',
                textTransform: 'none',
                borderRadius: 2,
                alignItems: 'center',
                justifyContent: 'flex-start',
                px: 3,
                py: 1.5,
              }}
              disabled={!canInviteMembers}
            >
              <Typography color="text.primary" sx={{}}>
                Convidar Membro
              </Typography>
            </Button>
          </Stack>
        </CardContent>
      </CustomCard>
      <CreateEventModal
        open={isEventModalOpen}
        onClose={() => setIsEventModalOpen(false)}
        spaceId={spaceId}
      />
      <InviteMemberModal
        open={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        spaceId={spaceId}
      />
    </>
  );
}
