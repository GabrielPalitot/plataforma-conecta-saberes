'use client';

import { Box, Card, CardContent, Chip, Stack, Typography, Button, Divider } from '@mui/material';
import {
  CheckCircle,
  Cancel,
  InsertDriveFile,
  PictureAsPdf,
  Image,
  VideoFile,
  Description,
} from '@mui/icons-material';
import { ResourceResponseDto } from '@/lib/generated-api';
import { formatBytes } from '@/common/utils'; // Certifique-se de ter essa util ou copie do FileCard
import { transformDate } from '@/common/transform-date';

interface ModerationCardProps {
  file: ResourceResponseDto;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  isProcessing: boolean;
}

const getFileIcon = (mimeType: string) => {
  if (mimeType.includes('pdf')) return <PictureAsPdf sx={{ color: 'error.main', fontSize: 32 }} />;
  if (mimeType.includes('presentation'))
    return <Description sx={{ color: 'warning.main', fontSize: 32 }} />;
  if (mimeType.includes('video'))
    return <VideoFile sx={{ color: 'secondary.main', fontSize: 32 }} />;
  if (mimeType.includes('image')) return <Image sx={{ color: 'primary.main', fontSize: 32 }} />;
  return <InsertDriveFile sx={{ color: 'text.secondary', fontSize: 32 }} />;
};

export function ModerationCard({ file, onApprove, onReject, isProcessing }: ModerationCardProps) {
  const { day } = transformDate(file.createdAt.toString());

  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <CardContent sx={{ p: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Stack direction="row" spacing={2} alignItems="center">
            {getFileIcon(file.mimeType)}
            <Box>
              <Typography variant="subtitle1" fontWeight={600} noWrap title={file.originalName}>
                {file.originalName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {formatBytes(file.size)} • {day}
              </Typography>
            </Box>
          </Stack>

          <Chip
            label="Pendente"
            size="small"
            color="warning"
            variant="outlined"
            sx={{ fontWeight: 600 }}
          />
        </Stack>

        <Typography variant="body2" color="text.secondary" gutterBottom>
          Enviado por: <strong>{file.uploader?.name}</strong>
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            color="success"
            fullWidth
            startIcon={<CheckCircle />}
            onClick={() => onApprove(file.id)}
            disabled={isProcessing}
            sx={{ textTransform: 'none', fontWeight: 600 }}
          >
            Aprovar
          </Button>
          <Button
            variant="contained"
            color="error"
            fullWidth
            startIcon={<Cancel />}
            onClick={() => onReject(file.id)}
            disabled={isProcessing}
            sx={{ textTransform: 'none', fontWeight: 600 }}
          >
            Rejeitar
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
