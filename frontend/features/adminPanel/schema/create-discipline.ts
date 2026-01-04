import z from 'zod';

export const createDisciplineSchema = z.object({
  name: z.string().min(3, 'Nome é obrigatório.'),
  disciplineCode: z.string().min(3, 'Código é obrigatório.'),
  courseId: z.string().uuid('Selecione um curso.'),
  assignedTo: z.string().uuid('Selecione um professor.'),
});
export type CreateDisciplineFormValues = z.infer<typeof createDisciplineSchema>;
