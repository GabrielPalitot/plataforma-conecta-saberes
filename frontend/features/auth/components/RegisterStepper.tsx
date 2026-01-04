'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, FormProvider } from 'react-hook-form';
import {
  Box,
  Button,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Typography,
  Avatar,
  CircularProgress,
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import { paths } from '@/common/paths';
import { PersonalDataForm } from './PersonalDataForm';
import { zodResolver } from '@hookform/resolvers/zod';
import { AcademicDataForm } from './AcademicDataForm';
import { ConfirmationStep } from './ConfirmationStep';
import { combinedSchema, FullFormValues } from '@/features/auth/schemas/register';
import { useMutation } from '@tanstack/react-query';
import { UserCreateDto, UserResponseDtoUserRoleEnum } from '@/lib/generated-api';
import { usersApi } from '@/common/api-client';
import { AxiosError } from 'axios';
import toast from 'react-hot-toast'; // 1. Importar o toast

const steps = ['Dados Pessoais', 'Dados Acadêmicos', 'Confirmação'];

function getStepContent(step: number) {
  switch (step) {
    case 0:
      return <PersonalDataForm />;
    case 1:
      return <AcademicDataForm />;
    case 2:
      return <ConfirmationStep />;
    default:
      throw new Error('Passo desconhecido');
  }
}

export function RegisterStepper() {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState(0);

  const methods = useForm<FullFormValues>({
    resolver: zodResolver(combinedSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      registrationNumber: '',
      designation: '',
    },
  });
  const { trigger, handleSubmit } = methods;

  const mutation = useMutation({
    mutationFn: (newUserData: UserCreateDto) => {
      return usersApi.usersControllerCreateUser({ userCreateDto: newUserData });
    },
    onSuccess: () => {
      toast.success('Conta criada com sucesso!');
      setActiveStep((prev) => prev + 1);
    },
    onError: (error: unknown) => {
      const axiosError = error as AxiosError<{ data?: { message?: string | string[] } }>;
      const msg = axiosError.response?.data?.data?.message;
      const displayMsg = Array.isArray(msg) ? msg[0] : msg || 'Erro ao criar conta. Tente novamente.';

      toast.error(displayMsg);
    }
  });

  const handleNext = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const fieldsPerStep: (keyof FullFormValues)[][] = [
      ['name', 'email', 'password', 'confirmPassword'],
      ['designation', 'registrationNumber'],
    ];

    const fieldsToValidate = fieldsPerStep[activeStep];
    const isStepValid = await trigger(fieldsToValidate, { shouldFocus: true });

    if (isStepValid) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleToLogin = () => {
    router.push(paths.login);
  };

  const onSubmit = (data: FullFormValues) => {
    const apiPayload: UserCreateDto = {
      name: data.name,
      email: data.email,
      password: data.password,
      userRole:
        data.designation === 'ALUNO'
          ? UserResponseDtoUserRoleEnum.Student
          : UserResponseDtoUserRoleEnum.Professor,
      registration: data.registrationNumber ? parseInt(data.registrationNumber, 10) : undefined,
    };

    mutation.mutate(apiPayload);
  };

  return (
    <Box>
      <Stack spacing={3} alignItems="center" mb={4}>
        <Avatar sx={{ bgcolor: 'primary.main', padding: 4 }}>
          <SchoolIcon sx={{ fontSize: 36 }} />
        </Avatar>
        <Stack spacing={0.1} alignItems="center">
          <Typography variant="h5" fontWeight={600} component="h1">
            Criar Conta - UFC Conecta Saberes
          </Typography>
          <Typography color="text.secondary" fontWeight={200} fontSize={14}>
            {activeStep === 0 && 'Preencha seus dados pessoais'}
            {activeStep === 1 && 'Informe seus dados acadêmicos'}
            {activeStep === 2 && 'Confirme suas informações'}
          </Typography>
        </Stack>
      </Stack>

      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {activeStep === steps.length ? (
        <Box sx={{ my: 4, textAlign: 'center' }}>
          <Typography variant="h6" gutterBottom>
            Cadastro realizado com sucesso!
          </Typography>
          <Typography color="text.secondary">
            Agora você pode fazer login na plataforma.
          </Typography>
          <Button variant="contained" onClick={handleToLogin} sx={{ mt: 3 }}>
            Ir para a página de Login
          </Button>
        </Box>
      ) : (
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>

            {getStepContent(activeStep)}

            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 4 }}>
              <Button
                color="inherit"
                onClick={activeStep === 0 ? handleToLogin : handleBack}
                sx={{ mr: 1 }}
                disabled={mutation.isPending}
              >
                {activeStep === 0 ? 'Já tenho conta' : 'Voltar'}
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />
              {activeStep === steps.length - 1 ? (
                <Button type="submit" variant="contained" disabled={mutation.isPending}>
                  {mutation.isPending ? <CircularProgress size={24} /> : 'Finalizar Cadastro'}
                </Button>
              ) : (
                <Button type="button" onClick={handleNext} variant="contained">
                  Próximo
                </Button>
              )}
            </Box>
          </form>
        </FormProvider>
      )}
    </Box>
  );
}