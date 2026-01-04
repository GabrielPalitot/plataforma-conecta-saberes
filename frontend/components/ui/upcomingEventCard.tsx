import { Box, Link, Typography } from '@mui/material';
import { CalendarToday as CalendarIcon } from '@mui/icons-material';
import { EventBaseResponseDto } from '@/lib/generated-api';
export default function UpcomingEventCard(upcomingEvent?: EventBaseResponseDto) {
  return (
    <Box
      sx={{
        backgroundColor: '#f5f5f5',
        padding: '12px',
        borderRadius: '4px',
        marginBottom: 2,
        border: '1px solid #ddd',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, marginBottom: 0.5 }}>
        <CalendarIcon sx={{ fontSize: 16, color: 'primary.dark' }} />
        <Typography variant="caption" sx={{ color: '#1976d2', fontWeight: 500 }}>
          Próximo Evento
        </Typography>
      </Box>

      <Typography
        variant="body2"
        sx={{
          color: '#666',
        }}
      >
        {upcomingEvent ? upcomingEvent.title : 'Sem eventos próximos'}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: 'primary.main',
          cursor: 'pointer',
          '&:hover': { textDecoration: 'underline' },
          marginBottom: 2,
        }}
      >
        <Link
          href={upcomingEvent ? upcomingEvent.locationOrLink : '#'}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          sx={{
            variant: 'body2',
            cursor: 'pointer',
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          {upcomingEvent ? upcomingEvent.locationOrLink : 'Nenhum link ou local definido'}
        </Link>
      </Typography>
    </Box>
  );
}
