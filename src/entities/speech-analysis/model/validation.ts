import { z } from 'zod';
import { zodNullableNumberField } from '@/shared/const/zod';

export const speechMetricsSchema = z.object({
  durationSec: zodNullableNumberField,
  totalWords: zodNullableNumberField,
  wpm: zodNullableNumberField,
  parasiteCount: zodNullableNumberField,
  parasitePercent: zodNullableNumberField,
  pausesCount: zodNullableNumberField,
  pausesPercent: zodNullableNumberField,
  badIntonationCount: zodNullableNumberField,
  badIntonationPercent: zodNullableNumberField,
  overallScore: zodNullableNumberField,
});

export const speechAnalysisListItemSchema = z.object({
  id: z.string(),
  totalWords: zodNullableNumberField,
  durationSec: zodNullableNumberField,
  wpm: zodNullableNumberField,
  parasitePercent: zodNullableNumberField,
  pausesPercent: zodNullableNumberField,
  badIntonationPercent: zodNullableNumberField,
  overallScore: zodNullableNumberField,
  createdAt: z.date(),
});
