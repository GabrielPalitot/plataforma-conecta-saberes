'use client';

import { Box, Stack, Typography, Skeleton } from '@mui/material';
import { Description, Folder, Storage, PictureAsPdf } from '@mui/icons-material';
import { TotalResumeDto } from '@/lib/generated-api';
import { formatBytes } from '@/common/utils';

interface RepositoryStatsProps {
  stats?: TotalResumeDto;
  isLoading: boolean;
}

export function RepositoryStats({ stats, isLoading }: RepositoryStatsProps) {
  if (isLoading) {
    return (
      <Box sx={{ p: 2, bgcolor: 'background.paper', borderRadius: 2 }}>
        <Skeleton variant="text" width="60%" height={32} sx={{ mb: 2 }} />
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} variant="rectangular" height={60} sx={{ mb: 1, borderRadius: 1 }} />
        ))}
      </Box>
    );
  }

  const data = [
    {
      id: 1,
      header: 'Total de Arquivos',
      number: stats?.totalResources || 0,
      icon: <Description color="primary" />,
    },
    {
      id: 2,
      header: 'Categorias Criadas',
      number: stats?.totalCategories || 0,
      icon: <Folder color="warning" />,
    },
    {
      id: 3,
      header: 'Espaço Utilizado',
      number: formatBytes(stats?.totalSizeUsed || 0),
      icon: <Storage color="secondary" />,
      isString: true,
    },
    {
      id: 4,
      header: 'Documentos PDF',
      number: stats?.totalPDFs || 0,
      icon: <PictureAsPdf color="error" />,
    },
  ];

  return (
    <Box sx={{ p: 3, bgcolor: 'background.paper', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
      <Typography variant="subtitle2" fontWeight={700} color="text.secondary" gutterBottom sx={{ mb: 3 }}>
        INFORMAÇÕES DO REPOSITÓRIO
      </Typography>

      <Stack spacing={3}>
        {data.map((stat) => (
          <Box key={stat.id}>
            <Stack direction="row" alignItems="center" spacing={1} mb={0.5}>
              {stat.icon}
              <Typography variant="body2" color="text.secondary">
                {stat.header}
              </Typography>
            </Stack>
            <Typography variant="h5" fontWeight={700} sx={{ pl: 4 }}>
              {stat.number}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
