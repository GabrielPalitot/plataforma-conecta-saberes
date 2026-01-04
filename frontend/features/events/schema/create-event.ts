import { EventCreateDtoEventTypeEnum } from '@/lib/generated-api';
import { z } from 'zod';

export const createEventSchema = z
  .object({
    title: z.string().min(3, 'O título é obrigatório.'),
    eventDescription: z.string().optional(),
    startTime: z.date().refine((val) => val instanceof Date && !isNaN(val.getTime()), {
      message: 'A data de início é obrigatória.',
    }),
    endTime: z.date().refine((val) => val instanceof Date && !isNaN(val.getTime()), {
      message: 'A data de término é obrigatória.',
    }),
    locationOrLink: z.string().optional(),
    eventType: z.enum(EventCreateDtoEventTypeEnum).refine((val) => !!val, {
      message: 'O tipo de evento é obrigatório.',
    }),
    notifyMembers: z.boolean().optional(),
  })
  .refine((data) => data.endTime > data.startTime, {
    message: 'A data de término deve ser posterior à data de início.',
    path: ['endTime'],
  });

export type CreateEventFormValues = z.infer<typeof createEventSchema>;
