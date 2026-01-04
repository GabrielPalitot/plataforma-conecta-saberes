import theme from '@/common/theme';
import { Card, SxProps } from '@mui/material';

export default function ClickCustomCard({
  children,
  sx,
  onClick,
}: {
  children: React.ReactNode;
  sx?: SxProps;
  onClick: () => void;
}) {
  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: 4,
        boxShadow: 'none',
        border: '1px solid',
        borderColor: 'divider',
        cursor: 'pointer',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          borderColor: theme.palette.primary.main,
          transform: 'translateY(-2px)',
          boxShadow: theme.shadows[2],
        },
        m: -2,
        mb: 1,
        ...sx,
      }}
      onClick={onClick}
    >
      {children}
    </Card>
  );
}
