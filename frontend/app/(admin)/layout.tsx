import AdminGuard from '@/features/adminPanel/components/AdminGuard';
import HeaderAdminPanel from '@/features/adminPanel/components/HeaderAdminPanel';
import { AuthProvider } from '@/providers/authProvider';
import { Box } from '@mui/material';

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      <AdminGuard>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'background.paper',
            minHeight: '100vh',
            width: '100%',
          }}
        >
          <HeaderAdminPanel />
          <Box
            component="main"
            sx={{
              flexGrow: 1,
              backgroundColor: 'background.paper',
              width: '100%',
            }}
          >
            {children}
          </Box>
        </Box>
      </AdminGuard>
    </AuthProvider>
  );
}
