import { Box } from '@mui/material';
import { EditSpaceForm } from '@/features/spaces/components/EditSpaceForm';
import { Metadata } from 'next';
import SpaceGuard from '@/features/auth/SpaceGuard';
import { SpaceMemberResponseDtoSpaceRoleEnum } from '@/lib/generated-api';

export const metadata: Metadata = {
  title: 'Editar Espaço | Conecta Saberes',
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditSpacePage({ params }: PageProps) {
  const { id } = await params;

  return (
    <SpaceGuard spaceId={id} allowedRoles={[SpaceMemberResponseDtoSpaceRoleEnum.Owner]}>
      <Box sx={{ p: { xs: 2, md: 4 }, display: 'flex', justifyContent: 'center' }}>
        <EditSpaceForm spaceId={id} />
      </Box>
    </SpaceGuard>
  );
}
