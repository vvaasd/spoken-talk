import { z } from 'zod';
import { userKpiDbSchema } from '../model';

export type UserStatsKpi = z.infer<typeof userKpiDbSchema>;
