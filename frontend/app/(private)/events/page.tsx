import { Box, Container } from '@mui/material';
import { EventsList } from '@/features/events/components/EventsList';
import MyEventsHeader from '@/features/events/components/MyEventsHeader';

export default function EventPage() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50' }}>
      <MyEventsHeader />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <EventsList />
      </Container>
    </Box>
  );
}
