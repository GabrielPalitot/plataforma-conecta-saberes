import { Box } from '@mui/material';
//import MySpacesHeader from '@/features/spaces/MySpacesHeader'; // Crie um header específico se quiser um título diferente
import { SpacesList } from '@/features/spaces/components/SpacesList';
import HeaderExploreCollaborationSpaces from '@/features/spaces/components/HeaderExploreCollaborationSpaces';

export default function MySpacesPage() {
  return (
    <Box>
      <HeaderExploreCollaborationSpaces />
      <SpacesList mode="mine" />
    </Box>
  );
}
