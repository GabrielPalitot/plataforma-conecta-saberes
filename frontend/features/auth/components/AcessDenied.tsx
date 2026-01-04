'use client';

import { Box, Button, Typography, Paper } from '@mui/material';
import { Lock } from '@mui/icons-material';
import Link from 'next/link';
import { paths } from '@/common/paths';

export default function AccessDenied({ message }: { message: string }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 6,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        border: '1px solid #e0e0e0',
        borderRadius: 2,
        bgcolor: 'background.default',
      }}
    >
      <Box
        sx={{
          width: 64,
          height: 64,
          bgcolor: 'error.light',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 2,
          color: 'error.main',
        }}
      >
        <Lock sx={{ fontSize: 32 }} />
      </Box>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Acesso Negado
      </Typography>
      <Typography color="text.secondary" sx={{ maxWidth: 400, mb: 3 }}>
        {message}
      </Typography>
      <Button variant="contained" href={paths.dashboard} LinkComponent={Link}>
        Voltar ao Dashboard
      </Button>
    </Paper>
  );
}
