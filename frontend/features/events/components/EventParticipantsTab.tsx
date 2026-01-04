import { useState } from 'react';
import { Box, Stack, Typography, Chip, Pagination, CircularProgress } from '@mui/material';
import { UserWithSpaceRoleDtoSpaceRoleEnum as SpaceRoleEnum } from '@/lib/generated-api';
import { CheckCircleOutline, ErrorOutline } from '@mui/icons-material';
import { useEventParticipants } from '../hooks/use-event-participants';
import CustomCard from '@/components/ui/customCard';
import { EventResponseDtoMyParticipationStatusEnum } from '@/lib/generated-api';
import { spaceRolesMap } from '@/common/constants';
import PersonWithAvatar from '@/components/ui/personWithAvatar';

interface EventParticipantsTabProps {
  eventId: string;
  totalSpots?: number;
}

export default function EventParticipantsTab({
  eventId,
  totalSpots = 46,
}: EventParticipantsTabProps) {
  const [page, setPage] = useState(1);
  const limit = 10;
  const { participants, total, isLoading, isError } = useEventParticipants(eventId, page, limit);

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Typography color="error" sx={{ p: 2 }}>
        Erro ao carregar participantes.
      </Typography>
    );
  }

  const getSpaceRole = (role: SpaceRoleEnum) => {
    const spaceRole = spaceRolesMap[role as keyof typeof spaceRolesMap];
    return spaceRole ? spaceRole.label : 'Membro';
  };

  return (
    <Stack spacing={3}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h6" fontWeight="bold">
          {total} Participantes Confirmados
        </Typography>
        <Chip label={`${totalSpots} vagas`} variant="outlined" size="small" />
      </Stack>

      <Stack spacing={2}>
        {participants.map((participation) => (
          <CustomCard key={participation.id} sx={{ p: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
              <Box flex={1} minWidth={0} overflow="hidden">
                {participation.student && <PersonWithAvatar user={participation.student} />}
              </Box>

              <Stack direction="column" alignItems="flex-end" spacing={0.5}>
                <Box>
                  {participation.participationStatus ===
                  EventResponseDtoMyParticipationStatusEnum.Confirmed ? (
                    <CheckCircleOutline color="success" />
                  ) : (
                    <ErrorOutline color="warning" />
                  )}
                </Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{
                    textAlign: 'right',
                    whiteSpace: 'nowrap',
                    display: { xs: 'block', sm: 'block' },
                  }}
                >
                  {getSpaceRole(participation.student?.spaceRole as SpaceRoleEnum)}
                </Typography>
              </Stack>
            </Stack>
          </CustomCard>
        ))}
      </Stack>

      {total > limit && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
          <Pagination
            count={Math.ceil(total / limit)}
            page={page}
            onChange={handlePageChange}
            color="primary"
          />
        </Box>
      )}
    </Stack>
  );
}
