'use client';

import CustomCard from '@/components/ui/customCard';
import CustomTitle from '@/components/ui/customTitle';
import { CardContent, Typography, Stack, Box, Button } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { UpComingEventResponseDto } from '@/lib/generated-api';
import { transformDate } from '@/common/transform-date';
import Link from 'next/link';
import { paths } from '@/common/paths';
import { useRouter } from 'next/navigation';
import ClickCustomCard from '@/components/ui/clickCustomCard';

export interface UpComingEventsProps {
  events: UpComingEventResponseDto[];
}

export function UpcomingEvents({ events }: UpComingEventsProps) {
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
              const { day, hour } = transformDate(event.eventStartDate.toString()) || {};
              return (
                <ClickCustomCard
                  onClick={() => router.push(paths.events.details(event.id))}
                  key={event.id}
                  sx={{ paddingX: 2, paddingY: 1 }}
                >
                  <Stack spacing={1}>
                    <Typography variant="subtitle1" fontWeight={600}>
                      {event.eventTitle}
                    </Typography>
                    <Typography variant="body2" color="text.primary">
                      {event.collaborationSpaceName}
                    </Typography>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      width="100%"
                    >
                      <Typography variant="body2" color="text.primary">
                        {day}
                      </Typography>
                      <Typography variant="body2" color="text.primary">
                        {hour}
                      </Typography>
                    </Box>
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
