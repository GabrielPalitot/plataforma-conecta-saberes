import { z } from 'zod';

export const createCourseSchema = z.object({
  name: z.string().min(3, { message: 'O nome do curso deve ter no mínimo 3 caracteres.' }),
  courseCode: z.string().optional(),
});

export type CreateCourseFormValues = z.infer<typeof createCourseSchema>;
