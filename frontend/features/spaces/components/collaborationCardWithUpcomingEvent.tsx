import { Box, Card, CardActionArea, CardContent, Chip, Grid, Typography } from '@mui/material';
import { People as PeopleIcon } from '@mui/icons-material';
import { CollaborationSpaceResponseDto } from '@/lib/generated-api';
import UpcomingEventCard from '../../../components/ui/upcomingEventCard';
import { paths } from '@/common/paths';
import { useRouter } from 'next/navigation';

export default function CollaborationCardWithUpcomingEvent(space: CollaborationSpaceResponseDto) {
  const router = useRouter();
  const handleCardClick = () => {
    router.push(paths.spaces.details(space.id));
  };

  return (
    <Grid size={{ xs: 12, sm: 6, md: 4 }} key={space.id}>
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          },
          transition: 'box-shadow 0.3s ease',
        }}
      >
        <CardActionArea
          onClick={handleCardClick}
          sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
        >
          <CardContent sx={{ flexGrow: 1 }}>
            <Box sx={{ display: 'flex', gap: 2, marginBottom: 2 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  backgroundColor: '#e0e0e0',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#666',
                  fontWeight: 'bold',
                  flexShrink: 0,
                }}
              >
                {space.creator?.name.charAt(0)}
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, marginBottom: 0.25 }}>
                  {space.spaceName}
                </Typography>
                <Typography variant="body2" sx={{ color: '#999' }}>
                  {space.discipline?.course?.name}
                </Typography>
              </Box>
            </Box>

            <Typography
              variant="body2"
              sx={{
                color: '#666',
                marginBottom: 2,
                lineHeight: 1.5,
              }}
            >
              {space.description}
            </Typography>

            <Typography
              variant="body2"
              sx={{
                fontWeight: 500,
                color: '#333',
                marginBottom: 1,
              }}
            >
              Professor
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#666',
                marginBottom: 2,
              }}
            >
              {space.creator?.name}
            </Typography>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                marginBottom: 2,
              }}
            >
              <PeopleIcon sx={{ fontSize: 18, color: '#999' }} />
              <Typography variant="body2" sx={{ color: '#666' }}>
                Membros: {space.membersCount}
              </Typography>
            </Box>
            {space.nextEvent && space.nextEvent.length > 0 && (
              <UpcomingEventCard {...space.nextEvent[0]} />
            )}
          </CardContent>

          <Box
            sx={{
              display: 'flex',
              gap: 1,
              padding: '16px',
              borderTop: '1px solid #e0e0e0',
              alignItems: 'center',
            }}
          >
            <Chip
              label={space.isActive ? 'Ativo' : 'Inativo'}
              size="small"
              sx={{
                backgroundColor: '#e8f5e9',
                color: '#2e7d32',
                fontWeight: 500,
              }}
            />
            <Box sx={{ flex: 1 }} />
            <Chip
              label={space.discipline?.name || 'Sem disciplina'}
              size="small"
              sx={{
                backgroundColor: 'primary.main',
                color: 'text.contrast',
                fontWeight: 500,
              }}
            />
          </Box>
        </CardActionArea>
      </Card>
    </Grid>
  );
}
