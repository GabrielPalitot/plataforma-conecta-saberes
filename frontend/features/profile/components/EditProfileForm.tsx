'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
    Box, Button, Card, CardContent, CardHeader,
    CircularProgress, Grid, Stack, TextField
} from '@mui/material';
import { Save } from '@mui/icons-material';
import { UserResponseDto } from '@/lib/generated-api';
import { useProfileMutations } from '../hooks/use-profile-mutation';

const schema = z.object({
    name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
    password: z.string().optional(),
    confirmPassword: z.string().optional(),
}).refine((data) => {
    if (data.password && data.password !== data.confirmPassword) {
        return false;
    }
    return true;
}, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"]
});

type FormValues = z.infer<typeof schema>;

export function EditProfileForm({ user }: { user: UserResponseDto }) {
    const { updateProfile, isUpdating } = useProfileMutations();

    const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: user.name,
            password: '',
            confirmPassword: ''
        }
    });

    const onSubmit = (data: FormValues) => {
        const payload: any = { name: data.name };
        if (data.password) {
            payload.password = data.password;
        }

        updateProfile(payload, {
            onSuccess: () => {
                reset({ name: data.name, password: '', confirmPassword: '' });
            }
        });
    };

    return (
        <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardHeader title="Editar Informações" subheader="Atualize seus dados pessoais e senha" />
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={3}>
                        <Grid size={{ xs: 12 }}>
                            <TextField
                                label="Nome Completo"
                                fullWidth
                                {...register('name')}
                                error={!!errors.name}
                                helperText={errors.name?.message}
                                disabled={isUpdating}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                label="Nova Senha (Opcional)"
                                type="password"
                                fullWidth
                                {...register('password')}
                                error={!!errors.password}
                                helperText={errors.password?.message}
                                disabled={isUpdating}
                                placeholder="Deixe em branco para manter"
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                label="Confirmar Nova Senha"
                                type="password"
                                fullWidth
                                {...register('confirmPassword')}
                                error={!!errors.confirmPassword}
                                helperText={errors.confirmPassword?.message}
                                disabled={isUpdating}
                            />
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                            <Box display="flex" justifyContent="flex-end">
                                <Button
                                    type="submit"
                                    variant="contained"
                                    startIcon={<Save />}
                                    disabled={isUpdating}
                                >
                                    {isUpdating ? <CircularProgress size={24} color="inherit" /> : 'Salvar Alterações'}
                                </Button>
                            </Box>
                        </Grid>
                    </Grid>
                </form>
            </CardContent>
        </Card>
    );
}