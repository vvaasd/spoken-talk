import { z } from 'zod';
import { speechAnalysisListItemSchema } from '../model';

export type SpeechAnalysisListItem = z.infer<
  typeof speechAnalysisListItemSchema
>;
