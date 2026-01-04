'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Box, Typography, CircularProgress, Button, Paper } from '@mui/material';
import { CheckCircle, Error } from '@mui/icons-material';
import { authApi } from '@/common/api-client'; // Supondo que você adicionou a rota no authApi
import { paths } from '@/common/paths';
import { Suspense } from 'react';

function ConfirmEmailContent() {
    const searchParams = useSearchParams();
    const token = searchParams.get('token');
    const router = useRouter();

    const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

    useEffect(() => {
        if (!token) {
            setStatus('error');
            return;
        }
        authApi.authControllerConfirmEmail({ token })
            .then(() => setStatus('success'))
            .catch(() => setStatus('error'));
    }, [token]);

    return (
        <Paper sx={{ p: 5, textAlign: 'center', maxWidth: 400, borderRadius: 2 }}>
            {status === 'loading' && (
                <>
                    <CircularProgress sx={{ mb: 2 }} />
                    <Typography>Verificando sua conta...</Typography>
                </>
            )}

            {status === 'success' && (
                <>
                    <CheckCircle sx={{ fontSize: 60, color: 'success.main', mb: 2 }} />
                    <Typography variant="h5" gutterBottom>Conta Ativada!</Typography>
                    <Typography color="text.secondary" sx={{ mb: 3 }}>
                        Seu e-mail foi confirmado com sucesso. Agora você pode fazer login.
                    </Typography>
                    <Button variant="contained" onClick={() => router.push(paths.login)}>
                        Ir para Login
                    </Button>
                </>
            )}

            {status === 'error' && (
                <>
                    <Error sx={{ fontSize: 60, color: 'error.main', mb: 2 }} />
                    <Typography variant="h5" gutterBottom>Falha na Ativação</Typography>
                    <Typography color="text.secondary" sx={{ mb: 3 }}>
                        O link é inválido ou já expirou.
                    </Typography>
                    <Button variant="outlined" onClick={() => router.push(paths.login)}>
                        Voltar
                    </Button>
                </>
            )}
        </Paper>
    );
}

export default function ConfirmEmailPage() {
    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', bgcolor: 'background.default' }}>
            <Suspense fallback={<CircularProgress />}>
                <ConfirmEmailContent />
            </Suspense>
        </Box>
    );
}