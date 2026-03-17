import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email('Неверный формат электронной почты'),
  password: z.string().min(8, 'Минимум 8 символов'),
  nickname: z.string().optional(),
  policy: z.literal(true, {
    errorMap: () => ({ message: 'Необходимо согласие' }),
  }),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
