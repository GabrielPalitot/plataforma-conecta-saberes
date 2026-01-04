import { LoginForm } from '@/features/auth/components/LoginForm';
import { Box } from '@mui/material';

import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login | Conecta Saberes',
};

export default function LoginPage() {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '',
      }}
    >
      <LoginForm />
    </Box>
  );
}
