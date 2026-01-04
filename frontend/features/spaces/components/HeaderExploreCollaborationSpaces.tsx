'use client';
import { Box, Button, IconButton, Typography } from '@mui/material';
import { ArrowBack as ArrowBackIcon, Add as AddIcon } from '@mui/icons-material';
import Link from 'next/link';
import { paths } from '@/common/paths';
import { hasPermToCreateSpaces } from '@/common/perms';
import { useAuth } from '@/hooks/use-auth';
export default function HeaderExploreCollaborationSpaces() {
  const { user, isLoading } = useAuth();
  const permToCreate = !isLoading && user && hasPermToCreateSpaces(user);
  return (
    <Box
      sx={{
        backgroundColor: '#fff',
        borderBottom: '1px solid #e0e0e0',
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <IconButton
          size="small"
          sx={{ color: '#333' }}
          title="Voltar"
          LinkComponent={Link}
          href={paths.dashboard}
        >
          <ArrowBackIcon />
        </IconButton>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 24,
              height: 24,
              backgroundColor: '#4caf50',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: '14px',
              fontWeight: 'bold',
            }}
          >
            🤝
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 600, color: '#333' }}>
            Espaços de Colaboração
          </Typography>
        </Box>
      </Box>
      {permToCreate && (
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            backgroundColor: '#1976d2',
            textTransform: 'none',
            fontWeight: 500,
          }}
        >
          Criar Espaço
        </Button>
      )}
    </Box>
  );
}
