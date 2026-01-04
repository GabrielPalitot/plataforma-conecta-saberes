import { Stack, Typography } from '@mui/material';
import { ReactNode } from 'react';
import CustomCard from './customCard';

interface InfoItemProps {
  icon: ReactNode;
  label: string;
  value: ReactNode;
}

export default function InfoItem({ icon, label, value }: InfoItemProps) {
  return (
    <CustomCard
      sx={{
        padding: 2,
        '&:hover': { backgroundColor: 'action.hover', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' },
        transition: 'box-shadow 0.3s ease',
      }}
    >
      <Stack spacing={1.5}>
        <Stack direction="row" spacing={1} alignItems="center" color="text.secondary">
          {icon}
          <Typography variant="caption">{label}</Typography>
        </Stack>
        <Typography fontWeight={500}>{value}</Typography>
      </Stack>
    </CustomCard>
  );
}
