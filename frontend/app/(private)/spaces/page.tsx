import { Box } from '@mui/material';
import HeaderExploreCollaborationSpaces from '@/features/spaces/components/HeaderExploreCollaborationSpaces';
import { SpacesList } from '@/features/spaces/components/SpacesList'; // Importe o novo componente

export default function AllCollaborationSpacesPage() {
  return (
    <Box>
      <HeaderExploreCollaborationSpaces />
      <SpacesList mode="all" />
    </Box>
  );
}
