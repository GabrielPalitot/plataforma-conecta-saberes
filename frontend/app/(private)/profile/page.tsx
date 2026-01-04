'use client';

import { Box, Container, Grid, Typography, Button, Stack } from '@mui/material';
import { useAuth } from '@/hooks/use-auth';
import { ProfileCard } from '@/features/profile/components/ProfileCard';
import { EditProfileForm } from '@/features/profile/components/EditProfileForm';
import BackButton from '@/components/ui/backButton';
import { Logout } from '@mui/icons-material';

export default function ProfilePage() {
    const { user, logout } = useAuth();

    if (!user) return null;

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', pb: 4 }}>
            <Box sx={{ bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider', py: 2, px: 3 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box display="flex" alignItems="center" gap={2}>
                        <BackButton />
                        <Typography variant="h6" fontWeight="bold">Meu Perfil</Typography>
                    </Box>
                    <Button
                        variant="outlined"
                        color="error"
                        startIcon={<Logout />}
                        onClick={logout}
                        size="small"
                    >
                        Sair
                    </Button>
                </Stack>
            </Box>

            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Grid container spacing={4}>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <ProfileCard user={user} />
                    </Grid>

                    <Grid size={{ xs: 12, md: 8 }}>
                        <EditProfileForm user={user} />
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}