import { z } from 'zod';
import { zodNullableNumberField } from '@/shared/const/zod';

export const userKpiDbSchema = z
  .object({
    _avg: z.object({
      overallScore: zodNullableNumberField,
    }),
    _sum: z.object({
      durationSec: zodNullableNumberField,
    }),
    _count: z.object({
      id: z.number(),
    }),
  })
  .transform((data) => ({
    averageScore: data._avg.overallScore,
    totalPracticeMinutes: data._sum.durationSec,
    totalSessions: data._count.id,
  }));
