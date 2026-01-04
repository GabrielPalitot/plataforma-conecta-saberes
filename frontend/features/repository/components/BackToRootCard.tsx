import { Card, CardActionArea, CardContent, Stack, Typography, Box } from '@mui/material';
import { Reply, DriveFolderUpload } from '@mui/icons-material';

interface BackToRootCardProps {
  onClick: () => void;
  isOver: boolean;
}

export function BackToRootCard({ onClick, isOver }: BackToRootCardProps) {
  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: 2,
        borderStyle: 'dashed',
        borderColor: isOver ? 'primary.main' : 'divider',
        bgcolor: isOver ? 'primary.50' : 'transparent',
        transition: 'all 0.2s ease',
      }}
    >
      <CardActionArea onClick={onClick}>
        <CardContent sx={{ p: 2, display: 'flex', alignItems: 'center', height: '100%' }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box
              sx={{
                color: isOver ? 'primary.main' : 'text.secondary',
                display: 'flex',
              }}
            >
              {isOver ? <DriveFolderUpload fontSize="large" /> : <Reply fontSize="large" />}
            </Box>

            <Box>
              <Typography
                variant="subtitle2"
                fontWeight={600}
                color={isOver ? 'primary.main' : 'text.primary'}
              >
                {isOver ? 'Soltar para Mover' : 'Voltar para Raiz'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Arraste arquivos aqui para tirar da pasta
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
