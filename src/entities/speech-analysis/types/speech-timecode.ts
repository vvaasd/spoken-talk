import type { Hh_mm_ss_SSS } from '@/shared/types';
import type { SpeechItem } from './speech-item';

export type RawSpeechTimecode = {
  start: Hh_mm_ss_SSS;
  end: Hh_mm_ss_SSS;
  type: SpeechItem;
  content?: string;
};

export type SpeechTimecode = {
  start: number;
  end: number;
  type: SpeechItem;
  content?: string;
};
