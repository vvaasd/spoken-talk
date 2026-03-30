import { z } from 'zod';
import { passwordSchema } from './const';

export const registerSchema = z.object({
  email: z.string().email('Неверный формат электронной почты'),
  password: passwordSchema,
  nickname: z.string().optional(),
  policy: z.literal(true, {
    errorMap: () => ({ message: 'Необходимо согласие' }),
  }),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
