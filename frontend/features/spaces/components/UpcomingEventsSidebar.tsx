import CustomCard from '@/components/ui/customCard';
import { EventResponseDto } from '@/lib/generated-api';
import { Box, Button, CardContent, Stack, Typography } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import CustomTitle from '@/components/ui/customTitle';
import { paths } from '@/common/paths';
import { transformDate } from '@/common/transform-date';
import Link from 'next/link';
import RenderLocation from '@/components/ui/renderLocation';
import ClickCustomCard from '@/components/ui/clickCustomCard';
import { useRouter } from 'next/navigation';
import ChipEventMyParticipation from '@/features/events/components/ChipEventMyParticipation';

export default function UpcomingEventsSidebar({ events }: { events: EventResponseDto[] }) {
  const router = useRouter();
  return (
    <CustomCard>
      <CardContent>
        <Stack direction="row" alignItems="center" spacing={2}>
          <CalendarTodayIcon />
          <CustomTitle title="Próximos Eventos" />
          <Box sx={{ flexGrow: 1 }} />
          <Button variant="text" size="small" href={paths.events.list} LinkComponent={Link}>
            Ver Todos
          </Button>
        </Stack>
        <Stack spacing={2} mt={2} mb={2}>
          {events.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              Nenhum evento encontrado
            </Typography>
          ) : (
            events.map((event) => {
              const { day, hour } = transformDate(event.startTime.toString()) || {};
              const eventDateText = day ? `${day} às ${hour}` : 'Data indisponível';
              return (
                <ClickCustomCard
                  key={event.id}
                  sx={{ paddingX: 2, paddingY: 1 }}
                  onClick={() => {
                    router.push(paths.events.details(event.id));
                  }}
                >
                  <Stack spacing={1}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                      <Typography variant="subtitle1" fontWeight={600}>
                        {event.title}
                      </Typography>
                      <ChipEventMyParticipation
                        myParticipationStatus={event.myParticipationStatus}
                      />
                    </Stack>
                    <Box display="flex" alignItems="center" width="100%">
                      <Stack direction="row" alignItems="center">
                        <CalendarTodayIcon fontSize="small" sx={{ mr: 0.5 }} />
                        <Typography variant="body2" color="text.primary">
                          {eventDateText}
                        </Typography>
                      </Stack>
                    </Box>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <RenderLocation
                        locationOrLink={event.locationOrLink || undefined}
                        eventType={event.eventType}
                      />
                    </Stack>
                  </Stack>
                </ClickCustomCard>
              );
            })
          )}
        </Stack>
      </CardContent>
    </CustomCard>
  );
}
