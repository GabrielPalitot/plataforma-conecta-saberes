import { Card, SxProps } from '@mui/material';

export default function CustomCard({ children, sx }: { children: React.ReactNode; sx?: SxProps }) {
  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: 4,
        boxShadow: 'none',
        border: '1px solid',
        borderColor: 'divider',
        ...sx,
      }}
    >
      {children}
    </Card>
  );
}
