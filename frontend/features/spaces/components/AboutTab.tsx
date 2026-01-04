import CustomCard from '@/components/ui/customCard';
import CustomTitle from '@/components/ui/customTitle';
import { CollaborationSpaceResponseDto } from '@/lib/generated-api';
import { Box, CircularProgress, Grid, Stack, Typography } from '@mui/material';
import { useSpaceStatsQuery } from '../hooks/use-spaces-query';

interface AboutTabProps {
  space: CollaborationSpaceResponseDto;
  spaceId: string;
}

export default function AboutTab({ space, spaceId }: AboutTabProps) {
  const { data, isLoading, isError } = useSpaceStatsQuery(spaceId);
  const stats = data?.data.data;

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }
  if (isError) {
    return (
      <Typography color="error" sx={{ p: 4 }}>
        Erro ao carregar as estatísticas do espaço.
      </Typography>
    );
  }
  return (
    <CustomCard sx={{ padding: 2 }}>
      <Stack>
        <CustomTitle title="Sobre este espaço" sx={{ fontSize: 28 }} />
        <CustomTitle title="Descrição" />
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 3 }}>
          {space.description}
        </Typography>
      </Stack>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>
            Informações
          </Typography>
          <Stack spacing={1.5}>
            <InfoItem label="Disciplina:" value={space.discipline?.name} />
            <InfoItem label="Curso:" value={space.discipline?.course?.name} />
            <InfoItem label="Professor:" value={space.creator?.name} />
            <InfoItem label="Membros:" value={space.membersCount} />
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>
            Estatísticas
          </Typography>
          <Stack spacing={1.5}>
            <InfoItem label="Posts esta semana:" value={stats?.weeklyPostsCount} />
            <InfoItem label="Eventos Realizados:" value={stats?.pastEventsCount} />
            <InfoItem
              label="Participação Média:"
              value={stats ? `${stats.averageParticipation}%` : 'N/A'}
            />
          </Stack>
        </Grid>
      </Grid>
    </CustomCard>
  );
}

const InfoItem = ({ label, value }: { label: string; value?: string | number }) => (
  <Box display="flex" justifyContent="space-between">
    <Typography variant="body2" color="text.secondary">
      {label}
    </Typography>
    <Typography variant="body2" fontWeight={500}>
      {value ?? 'N/A'}
    </Typography>
  </Box>
);
