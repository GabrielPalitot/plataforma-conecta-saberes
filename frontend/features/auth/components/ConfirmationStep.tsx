'use client';

import { Box, Stack, Typography, Alert } from '@mui/material';
import { useFormContext } from 'react-hook-form';

export function ConfirmationStep() {
  const {
    watch,
    register,
    formState: { errors },
  } = useFormContext();

  const formData = watch();

  return (
    <Stack spacing={3} sx={{ mt: 3 }}>
      <Typography variant="h6" fontWeight={600}>
        Revise os seus dados:
      </Typography>

      <Stack
        spacing={1.5}
        sx={{ p: 2, border: '1px solid', borderColor: 'grey.300', borderRadius: 1 }}
      >
        <DataItem label="Nome:" value={formData.name} />
        <DataItem label="Email:" value={formData.email} />
        <DataItem label="Papel:" value={formData.designation} />
        <DataItem label="Matrícula:" value={formData.registrationNumber} />
      </Stack>

      <Alert severity="info" sx={{ mt: 2 }}>
        Ao criar a sua conta, você receberá um email de confirmação no endereço fornecido. Verifique
        a sua caixa de entrada.
      </Alert>
    </Stack>
  );
}

const DataItem = ({ label, value }: { label: string; value: string }) => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
    <Typography fontWeight={500}>{label}</Typography>
    <Typography color="text.secondary">{value}</Typography>
  </Box>
);
