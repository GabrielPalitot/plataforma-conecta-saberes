import { Box, Typography, CircularProgress, Paper, Grid } from '@mui/material';
import { ModerationCard } from '@/features/repository/components/ModerationCard';
import { ResourceResponseDto } from '@/lib/generated-api';

interface RepositoryModerationViewProps {
  isLoading: boolean;
  resources: ResourceResponseDto[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  isProcessing: boolean;
}

export function RepositoryModerationView({
  isLoading,
  resources,
  onApprove,
  onReject,
  isProcessing,
}: RepositoryModerationViewProps) {
  return (
    <Box>
      <Typography variant="h6" mb={2}>
        Fila de Aprovação
      </Typography>
      {isLoading ? (
        <Box display="flex" justifyContent="center" p={4}>
          <CircularProgress />
        </Box>
      ) : resources.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center', color: 'text.secondary' }}>
          Não há arquivos pendentes de aprovação.
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {resources.map((file) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={file.id}>
              <ModerationCard
                file={file}
                onApprove={onApprove}
                onReject={onReject}
                isProcessing={isProcessing}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
