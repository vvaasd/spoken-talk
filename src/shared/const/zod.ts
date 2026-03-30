import { z } from 'zod';

export const zodNullableNumberField = z
  .number()
  .nullable()
  .transform((v) => v ?? 0);
