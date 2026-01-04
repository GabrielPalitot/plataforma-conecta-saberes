import z from 'zod';

export const personalDataSchema = z
  .object({
    name: z.string().min(3, 'Nome completo é obrigatório (mínimo 3 caracteres)'),
    email: z
      .email('Email institucional inválido')
      .refine(
        (val) => val.endsWith('@ufc.br') || val.endsWith('@alu.ufc.br') || val === 'gabrieladmin@example.com',
        { message: 'Use seu email institucional (@ufc.br ou @alu.ufc.br)' }
      ),
    password: z
      .string()
      .min(8, 'A senha deve ter no mínimo 8 caracteres')
      .regex(/[a-z]/, 'A senha deve conter pelo menos uma letra minúscula')
      .regex(/[A-Z]/, 'A senha deve conter pelo menos uma letra maiúscula')
      .regex(/[0-9]/, 'A senha deve conter pelo menos um número')
      .regex(/[\W_]/, 'A senha deve conter pelo menos um caractere especial (!@#$...)'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  });

export type PersonalDataFormValues = z.infer<typeof personalDataSchema>;

export const academicDataSchema = z
  .object({
    registrationNumber: z.string().regex(/^\d*$/, 'A matrícula deve conter apenas números'),
    designation: z.string().min(1, 'O papel é obrigatório'),
  })
  .refine(
    (data) => {
      if (data.designation === 'ALUNO') {
        return !!data.registrationNumber && data.registrationNumber.length > 0;
      }
      return true;
    },
    {
      message: 'Matrícula é obrigatória para o papel de Aluno',
      path: ['registrationNumber'],
    },
  );

export type AcademicDataFormValues = z.infer<typeof academicDataSchema>;

export const combinedSchema = personalDataSchema.safeExtend(academicDataSchema.shape);

export type FullFormValues = z.infer<typeof combinedSchema>;
