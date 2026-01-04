import { Box } from '@mui/material';

export default function dashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <Box sx={{ backgroundColor: 'background.paper', minHeight: '100vh', width: '100%' }}>{children}</Box>;
}
