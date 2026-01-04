import SpaceAccessGuard from '@/features/spaces/components/SpaceAccessGuard';
import { SpaceProvider } from '@/features/spaces/context/SpaceContext';
import { Box } from '@mui/material';

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ id: string }>; // Next.js 15 params são Promises
}

export default async function SpaceDetailsLayout({ children, params }: LayoutProps) {
  const resolvedParams = await params;
  const spaceId = resolvedParams.id;

  return (
    <SpaceAccessGuard spaceId={spaceId}>
      <SpaceProvider spaceId={spaceId}>
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.paper' }}>{children}</Box>
      </SpaceProvider>
    </SpaceAccessGuard>
  );
}
