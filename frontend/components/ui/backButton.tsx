'use client';

import { paths } from '@/common/paths';
import { Box, IconButton, Typography } from '@mui/material';
import Link from 'next/link';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import { useRouter } from 'next/navigation';

interface BackButtonProps {
  path?: string;
  useHistory?: boolean;
}

export default function BackButton({ path, useHistory }: BackButtonProps) {
  const router = useRouter();

  const commonStyles = {
    cursor: 'pointer',
    transition: 'background 0.2s',
    '&:hover': {
      backgroundColor: 'action.hover',
    },
    padding: 1.2,
    borderRadius: 2,
  };

  const content = (
    <>
      <KeyboardBackspaceIcon
        sx={{
          width: 32,
          height: 32,
          color: 'primary.main',
          transition: 'color 0.2s',
          '&:hover': {
            color: 'primary.dark',
          },
        }}
      />
      <Typography
        variant="h6"
        color="text.primary"
        sx={{ marginLeft: 2, alignSelf: 'center', fontWeight: 600 }}
      >
        Voltar
      </Typography>
    </>
  );

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', paddingLeft: { xs: 1.5, sm: 2 } }}>
      {useHistory ? (
        <IconButton onClick={() => router.back()} sx={commonStyles}>
          {content}
        </IconButton>
      ) : (
        <IconButton component={Link} href={path || paths.dashboard}>
          {content}
        </IconButton>
      )}
    </Box>
  );
}
