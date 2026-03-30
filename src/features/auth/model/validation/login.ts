import { z } from 'zod';
import { passwordSchema } from './const';

export const loginSchema = z.object({
  email: z.string().email('Неверный формат электронной почты'),
  password: passwordSchema,
  rememberMe: z.boolean().optional(),
});

export type LoginSchema = z.infer<typeof loginSchema>;
export type LoginInput = z.input<typeof loginSchema>;
