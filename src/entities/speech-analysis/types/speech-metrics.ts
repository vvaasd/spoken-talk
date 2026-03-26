import { z } from 'zod';
import { speechMetricsSchema } from '../model';

export type SpeechMetrics = z.infer<typeof speechMetricsSchema>;
