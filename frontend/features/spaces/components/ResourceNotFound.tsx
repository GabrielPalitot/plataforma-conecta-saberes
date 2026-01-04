'use client';

import { Box, Button, Typography, Paper } from '@mui/material';
import { SearchOff } from '@mui/icons-material';
import Link from 'next/link';
import { paths } from '@/common/paths';

interface ResourceNotFoundProps {
  message?: string;
  backUrl?: string;
  backLabel?: string;
}

export default function ResourceNotFound({
  message = 'O recurso que você está procurando não existe ou foi removido.',
  backUrl = paths.dashboard,
  backLabel = 'Voltar ao Dashboard',
}: ResourceNotFoundProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        p: 2,
      }}
    >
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
          maxWidth: 480,
        }}
      >
        <Box
          sx={{
            width: 64,
            height: 64,
            bgcolor: 'grey.100',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 2,
            color: 'text.secondary',
          }}
        >
          <SearchOff sx={{ fontSize: 32 }} />
        </Box>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Não Encontrado
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          {message}
        </Typography>
        <Button variant="contained" href={backUrl} LinkComponent={Link}>
          {backLabel}
        </Button>
      </Paper>
    </Box>
  );
}
