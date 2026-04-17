import type { Hh_mm_ss_SSSS } from '@/shared/types';
import type { SpeechItem } from './speech-item';

export type RawSpeechTimecode = {
  start: Hh_mm_ss_SSSS;
  end: Hh_mm_ss_SSSS;
  type: SpeechItem;
  content?: string;
};

export type SpeechTimecode = {
  start: number;
  end: number;
  type: SpeechItem;
  content?: string;
};
