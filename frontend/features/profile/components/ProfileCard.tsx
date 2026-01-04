'use client';

import { Avatar, Box, Card, CardContent, Chip, Divider, Stack, Typography } from '@mui/material';
import { Email, CalendarToday, Badge } from '@mui/icons-material';
import { UserResponseDto } from '@/lib/generated-api';
import { avatarLetters } from '@/common/utils';
import { transformDate } from '@/common/transform-date';

export function ProfileCard({ user }: { user: UserResponseDto }) {
    const { day } = transformDate(user.createdAt.toString());

    const roleColors: Record<string, "default" | "primary" | "secondary" | "error"> = {
        ADMIN: 'error',
        PROFESSOR: 'secondary',
        STUDENT: 'primary',
    };

    return (
        <Card variant="outlined" sx={{ borderRadius: 2, height: '100%' }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 4 }}>
                <Avatar
                    sx={{
                        width: 120,
                        height: 120,
                        fontSize: 48,
                        bgcolor: 'primary.main',
                        mb: 2,
                        boxShadow: 3,
                    }}
                >
                    {avatarLetters(user.name)}
                </Avatar>

                <Typography variant="h5" fontWeight="bold" align="center">
                    {user.name}
                </Typography>

                <Chip
                    label={user.userRole}
                    color={roleColors[user.userRole] || 'default'}
                    size="small"
                    sx={{ mt: 1, fontWeight: 600 }}
                />

                <Box width="100%" mt={4}>
                    <Divider sx={{ mb: 2 }} />

                    <Stack spacing={2}>
                        <Stack direction="row" spacing={2} alignItems="center" color="text.secondary">
                            <Email fontSize="small" />
                            <Typography variant="body2">{user.email}</Typography>
                        </Stack>

                        {user.registration && (
                            <Stack direction="row" spacing={2} alignItems="center" color="text.secondary">
                                <Badge fontSize="small" />
                                <Typography variant="body2">Matrícula: {user.registration}</Typography>
                            </Stack>
                        )}

                        <Stack direction="row" spacing={2} alignItems="center" color="text.secondary">
                            <CalendarToday fontSize="small" />
                            <Typography variant="body2">Membro desde {day}</Typography>
                        </Stack>
                    </Stack>
                </Box>
            </CardContent>
        </Card>
    );
}