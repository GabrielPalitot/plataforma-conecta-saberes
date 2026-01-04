import { z } from 'zod';

export const createSpaceSchema = z.object({
  spaceName: z.string().min(3, 'O nome do espaço é obrigatório (mínimo 3 caracteres).'),
  description: z.string().optional(),
  courseId: z.uuid('Por favor, selecione um curso válido.'),
  disciplineId: z.uuid('Por favor, selecione uma disciplina válida.'),
});

export type CreateSpaceFormValues = z.infer<typeof createSpaceSchema>;
