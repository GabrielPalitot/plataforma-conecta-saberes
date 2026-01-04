import { Container } from '@mui/material';
import { MembersTable } from '@/features/spaceMembers/components/MembersTable';
import { Metadata } from 'next';
import { MembersHeader } from '@/features/spaceMembers/components/MembersHeader';
import { MembersStatsCards } from '@/features/spaceMembers/components/MembersStatsCards';

export const metadata: Metadata = {
  title: 'Membros do Espaço | Conecta Saberes',
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function MembersPage({ params }: PageProps) {
  const resolvedParams = await params;
  const spaceId = resolvedParams.id;

  return (
    <>
      <MembersHeader spaceId={spaceId} />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <MembersStatsCards spaceId={spaceId} />
        <MembersTable spaceId={spaceId} />
      </Container>
    </>
  );
}
