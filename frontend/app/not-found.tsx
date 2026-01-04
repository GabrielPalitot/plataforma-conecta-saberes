import Link from 'next/link';
import { Box, Button, Paper, Typography } from '@mui/material';
import { SearchOff } from '@mui/icons-material';
import { paths } from '@/common/paths';

export default function NotFound() {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        bgcolor: 'background.default',
        p: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: { xs: 4, md: 6 },
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 3,
          bgcolor: 'background.paper',
          maxWidth: 480,
          width: '100%',
        }}
      >
        <Box
          sx={{
            width: 80,
            height: 80,
            bgcolor: 'action.hover',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 3,
            color: 'text.secondary',
          }}
        >
          <SearchOff sx={{ fontSize: 40 }} />
        </Box>

        <Typography variant="h3" fontWeight={800} color="primary" sx={{ mb: 1 }}>
          404
        </Typography>

        <Typography variant="h5" fontWeight={600} gutterBottom color="text.primary">
          Página não encontrada
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Desculpe, não conseguimos encontrar a página que você está procurando. Ela pode ter sido
          movida ou excluída.
        </Typography>

        <Button
          variant="contained"
          size="large"
          LinkComponent={Link}
          href={paths.dashboard}
          sx={{ textTransform: 'none', fontWeight: 600, px: 4 }}
        >
          Voltar ao Início
        </Button>
      </Paper>
    </Box>
  );
}
