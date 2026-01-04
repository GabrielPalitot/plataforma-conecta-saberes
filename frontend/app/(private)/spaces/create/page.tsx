'use client';

import { Box } from '@mui/material';
import { CreateSpaceForm } from '@/features/spaces/components/CreateSpaceForm';

export default function CreateSpacePage() {
  return (
    <Box sx={{ p: { xs: 2, md: 4 }, display: 'flex', justifyContent: 'center' }}>
      <CreateSpaceForm />
    </Box>
  );
}
