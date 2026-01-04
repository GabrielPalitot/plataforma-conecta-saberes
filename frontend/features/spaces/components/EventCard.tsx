import CustomTitle from '@/components/ui/customTitle';
import { EventResponseDto } from '@/lib/generated-api';
import { Box, CardContent, Stack, Typography } from '@mui/material';
import IconWithText from '@/components/ui/iconWithText';
import { People, ArrowForward } from '@mui/icons-material';
import { transformDate } from '@/common/transform-date';
import { EventActions } from '../../events/components/EventActions';
import { paths } from '@/common/paths';
import { useRouter } from 'next/navigation';
import ClickCustomCard from '@/components/ui/clickCustomCard';
import RenderLocation from '@/components/ui/renderLocation';
import ChipEventMyParticipation from '@/features/events/components/ChipEventMyParticipation';

export default function EventCard({ props }: { props: EventResponseDto }) {
  const router = useRouter();

  const startDate = new Date(props.startTime);
  const dayNumber = startDate.getDate();
  const monthName = startDate.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '');

  const { hour } = transformDate(props.startTime.toString()) || '';
  const confirmedCount = props.participantCounts?.confirmed.toString() || '0';
  const confirmedText =
    confirmedCount === '1' ? 'participante confirmado' : 'participantes confirmados';

  const handleCardClick = () => {
    router.push(paths.events.details(props.id));
  };

  const isRenderEventActions = () => {
    if (props.endTime && new Date(props.endTime) < new Date()) {
      return false;
    }
    return true;
  };

  return (
    <ClickCustomCard onClick={handleCardClick}>
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={{ xs: 2, sm: 3 }}
          alignItems="flex-start"
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'row', sm: 'column' },
              alignItems: 'center',
              justifyContent: { xs: 'flex-start', sm: 'center' },
              minWidth: { xs: '100%', sm: 60 },
              gap: { xs: 1, sm: 0 },
              pt: { xs: 0, sm: 1 },
            }}
          >
            <Typography variant="h5" component="span" fontWeight="bold" color="text.primary">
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
              {hour}
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1, width: '100%' }}>
            <Stack spacing={2}>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                <Box sx={{ width: '100%' }}>
                  <CustomTitle title={props.title} />

                  <Stack spacing={1} sx={{ mt: 1 }}>
                    <Stack
                      direction={{ xs: 'column', sm: 'row' }}
                      spacing={2}
                      alignItems={{ xs: 'flex-start', sm: 'center' }}
                    >
                      <IconWithText icon={People} text={`${confirmedCount} ${confirmedText}`} />

                      <Box sx={{ minWidth: 0 }}>
                        <RenderLocation
                          locationOrLink={props.locationOrLink || undefined}
                          eventType={props.eventType}
                        />
                      </Box>
                    </Stack>
                  </Stack>
                </Box>

                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                  sx={{ display: { xs: 'none', sm: 'flex' } }}
                >
                  <ChipEventMyParticipation myParticipationStatus={props.myParticipationStatus} />
                  <ArrowForward color="action" />
                </Stack>
              </Stack>

              <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
                <ChipEventMyParticipation myParticipationStatus={props.myParticipationStatus} />
              </Box>

              {isRenderEventActions() && (
                <Box onClick={(e) => e.stopPropagation()}>
                  <EventActions
                    eventId={props.id}
                    currentStatus={props.myParticipationStatus}
                    spaceId={props.spaceId}
                  />
                </Box>
              )}
            </Stack>
          </Box>
        </Stack>
      </CardContent>
    </ClickCustomCard>
  );
}
