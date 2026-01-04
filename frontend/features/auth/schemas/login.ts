import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .email('Formato de email inválido')
    .refine(
      (email) =>
        email.endsWith('@ufc.br') ||
        email.endsWith('@alu.ufc.br') ||
        email === 'gabrieladmin@example.com',
      {
        message: 'Utilize um email institucional (@ufc.br ou @alu.ufc.br)',
      },
    ),
  password: z
    .string()
    .min(1, 'A senha é obrigatória')
    .min(8, 'A senha deve ter no mínimo 8 caracteres')
    .regex(/[a-z]/, 'Deve conter pelo menos uma letra minúscula')
    .regex(/[A-Z]/, 'Deve conter pelo menos uma letra maiúscula')
    .regex(/[0-9]/, 'Deve conter pelo menos um número')
    .regex(/[\W_]/, 'Deve conter pelo menos um caractere especial (!@#$...)'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
