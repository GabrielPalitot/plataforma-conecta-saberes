'use client';
import { CardActionArea, CardContent, Typography, Box, Stack, useTheme } from '@mui/material';
import { LocationOnOutlined, PeopleOutline, ArrowForward, BookOutlined } from '@mui/icons-material';
import { EventResponseDto } from '@/lib/generated-api';
import CustomCard from '@/components/ui/customCard';
import ChipEventMyParticipation from './ChipEventMyParticipation';

interface EventCardProps {
  event: EventResponseDto;
  onClick?: () => void;
}

export function EventCardAll({ event, onClick }: EventCardProps) {
  const theme = useTheme();
  const startDate = new Date(event.startTime);

  const day = startDate.getDate();
  const month = startDate.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '');
  const time = startDate.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  return (
    <CustomCard
      sx={{
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          borderColor: theme.palette.primary.main,
          transform: 'translateY(-2px)',
          boxShadow: theme.shadows[2],
        },
      }}
    >
      <CardActionArea onClick={onClick}>
        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
          <Stack direction="row" spacing={{ xs: 2, sm: 3 }} alignItems="center">
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                minWidth: { xs: 50, sm: 60 },
              }}
            >
              <Typography
                variant="h5"
                component="span"
                fontWeight="bold"
                color="text.primary"
                sx={{ fontSize: { xs: '1.25rem', sm: '1.5rem' } }}
              >
                {day}
              </Typography>
              <Typography
                variant="body2"
                component="span"
                color="text.secondary"
                sx={{ textTransform: 'capitalize', fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
              >
                de {month}.
              </Typography>
              <Typography
                variant="caption"
                component="span"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                {time}
              </Typography>
            </Box>

            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Stack spacing={1}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  spacing={1}
                >
                  <Typography
                    variant="h6"
                    component="h3"
                    fontWeight="600"
                    sx={{
                      fontSize: { xs: '1rem', sm: '1.125rem' },
                      lineHeight: 1.3,
                    }}
                  >
                    {event.title}
                  </Typography>
                  <ChipEventMyParticipation myParticipationStatus={event.myParticipationStatus} />
                </Stack>

                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="flex-end"
                  spacing={1}
                >
                  <Stack spacing={0.5}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <BookOutlined fontSize="small" color="action" sx={{ fontSize: '1rem' }} />
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        noWrap
                        sx={{ fontSize: '0.875rem' }}
                      >
                        {event.collaborationSpace?.spaceName || ''}
                      </Typography>
                    </Stack>

                    <Stack direction="row" spacing={1} alignItems="center">
                      <LocationOnOutlined
                        fontSize="small"
                        color="action"
                        sx={{ fontSize: '1rem' }}
                      />
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        noWrap
                        sx={{ fontSize: '0.875rem', maxWidth: { xs: 120, sm: 180 } }}
                      >
                        {event.locationOrLink || 'Local não definido'}
                      </Typography>
                    </Stack>

                    <Stack direction="row" spacing={1} alignItems="center">
                      <PeopleOutline fontSize="small" color="action" sx={{ fontSize: '1rem' }} />
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        noWrap
                        sx={{ fontSize: '0.875rem' }}
                      >
                        {event.participantCounts?.confirmed || 0} confirmados
                      </Typography>
                    </Stack>
                  </Stack>

                  <ArrowForward color="action" fontSize="small" />
                </Stack>
              </Stack>
            </Box>
          </Stack>
        </CardContent>
      </CardActionArea>
    </CustomCard>
  );
}
