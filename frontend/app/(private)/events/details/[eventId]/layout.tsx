import { Box } from '@mui/material';
import EventAccessGuard from '@/features/events/components/EventAccessGuard';

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ eventId: string }>;
}

export default async function EventDetailsLayout({ children, params }: LayoutProps) {
  const resolvedParams = await params;
  const eventId = resolvedParams.eventId;

  return (
    <EventAccessGuard eventId={eventId}>
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.paper' }}>{children}</Box>
    </EventAccessGuard>
  );
}
