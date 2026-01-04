'use client';
import { Box } from '@mui/material';
import { colors } from '@/common/colors';
import { RegisterStepper } from '@/features/auth/components/RegisterStepper';

export default function RegisterPage() {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: colors.background.default,
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 800,
          padding: 4,
          borderRadius: 2,
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          backgroundColor: colors.background.paper,
        }}
      >
        <RegisterStepper />
      </Box>
    </Box>
  );
}
