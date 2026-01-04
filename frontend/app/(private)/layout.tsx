import AuthGuard from '@/features/auth/components/AuthGuard';
import { AuthProvider } from '@/providers/authProvider';
import { Box } from '@mui/material';

export default function PrivateLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      <AuthGuard>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            backgroundColor: 'background.paper',
          }}
        >
          <Box
            component="main"
            sx={{
              flexGrow: 1,
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {children}
          </Box>
        </Box>
      </AuthGuard>
    </AuthProvider>
  );
}
