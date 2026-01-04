import { CardContent, Typography, Stack, Divider, Box, Tooltip } from '@mui/material';
import { AccessTime, People } from '@mui/icons-material';
import { EventResponseDto } from '@/lib/generated-api';
import { EventResponseDtoEventTypeEnum as EventType } from '@/lib/generated-api';
import { getEventDuration } from '@/common/transform-date';
import InfoItem from '@/components/ui/eventInfoItem';
import CustomCard from '@/components/ui/customCard';
import RenderLocation from '@/components/ui/renderLocation';
import { EventActions } from './EventActions';
import CustomTitle from '@/components/ui/customTitle';
import ChipEventMyParticipation from './ChipEventMyParticipation';

export function EventPrimaryInfoCard({
  event,
  totalSpaceMembers,
}: {
  event: EventResponseDto;
  totalSpaceMembers: number;
}) {
  const eventDuration = getEventDuration(event.startTime, event.endTime);

  const startDate = new Date(event.startTime);
  const dayNumber = startDate.getDate();
  const monthName = startDate.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '');
  const time = startDate.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  const counts = {
    confirmed: event.participantCounts?.confirmed || 0,
    maybe: event.participantCounts?.maybe || 0,
    declined: event.participantCounts?.declined || 0,
  };
  const totalResponded = counts.confirmed + counts.maybe + counts.declined;
  const notResponded = Math.max(0, totalSpaceMembers - totalResponded);

  const tooltipContent = (
    <Stack spacing={0.5}>
      <Typography variant="caption">Respostas ao evento:</Typography>
      <Typography variant="body2">
        <strong>{counts.maybe}</strong> Talvez
      </Typography>
      <Typography variant="body2">
        <strong>{counts.declined}</strong> Recusaram
      </Typography>
      <Typography variant="body2">
        <strong>{notResponded}</strong> Não responderam
      </Typography>
    </Stack>
  );

  const isRenderEventActions = () => {
    if (event.endTime && new Date(event.endTime) < new Date()) {
      return false;
    }
    return true;
  };

  return (
    <CustomCard>
      <CardContent sx={{ padding: 3 }}>
        <Stack spacing={3}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems="flex-start">
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'row', sm: 'column' },
                alignItems: 'center',
                justifyContent: { xs: 'flex-start', sm: 'center' },
                minWidth: { xs: '100%', sm: 70 },
                gap: { xs: 1, sm: 0 },
                pt: { xs: 0, sm: 1 },
                borderRight: { xs: 'none', sm: '1px solid #e0e0e0' },
                pr: { xs: 0, sm: 2 },
                mr: { xs: 0, sm: 1 },
              }}
            >
              <Typography variant="h4" component="span" fontWeight="bold" color="text.primary">
                {dayNumber}
              </Typography>
              <Typography
                variant="body2"
                component="span"
                color="text.secondary"
                sx={{ textTransform: 'capitalize' }}
              >
                de {monthName}.
              </Typography>
              <Typography
                variant="caption"
                component="span"
                color="text.secondary"
                sx={{ mt: { xs: 0, sm: 0.5 }, ml: { xs: 'auto', sm: 0 } }}
              >
                {time}
              </Typography>
            </Box>

            <Box sx={{ flexGrow: 1, width: '100%' }}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="flex-start"
                spacing={2}
              >
                <Box>
                  <CustomTitle title={event.title} />
                  <ChipEventMyParticipation myParticipationStatus={event.myParticipationStatus} />
                </Box>

                <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                  {isRenderEventActions() && (
                    <EventActions
                      eventId={event.id}
                      spaceId={event.spaceId}
                      currentStatus={event.myParticipationStatus}
                    />
                  )}
                </Box>
              </Stack>
            </Box>
          </Stack>

          <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
            {isRenderEventActions() && (
              <EventActions
                eventId={event.id}
                spaceId={event.spaceId}
                currentStatus={event.myParticipationStatus}
              />
            )}
          </Box>

          <Divider />

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={3}
            divider={
              <Divider
                orientation="vertical"
                flexItem
                sx={{ display: { xs: 'none', sm: 'block' } }}
              />
            }
          >
            <Box sx={{ flex: 1 }}>
              <InfoItem icon={<AccessTime />} label="Duração" value={eventDuration} />
            </Box>

            <Box sx={{ flex: 1 }}>
              <Tooltip title={tooltipContent} arrow>
                <Box sx={{ cursor: 'pointer' }}>
                  <InfoItem
                    icon={<People />}
                    label="Confirmados"
                    value={event.participantCounts?.confirmed.toString() || '0'}
                  />
                </Box>
              </Tooltip>
            </Box>

            <Box sx={{ flex: 1 }}>
              <RenderLocation
                eventType={event.eventType as EventType}
                locationOrLink={event.locationOrLink}
              />
            </Box>
          </Stack>

          <Divider />

          <Box>
            <CustomTitle title="Descrição" />
            <Typography variant="body1" color="text.secondary" whiteSpace="pre-line" sx={{ mt: 1 }}>
              {event.eventDescription || 'Nenhuma descrição fornecida para este evento.'}
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </CustomCard>
  );
}
