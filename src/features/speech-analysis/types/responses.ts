import type {
  SpeechTimecode,
  SpeechSessionStatus,
  SpeechMetrics,
} from '@/entities/speech-analysis';

export type NewSpeechAnalysisResponse = {
  sessionId: string;
};

export type GetSpeechAnalysisResponse = {
  sessionId: string;
  sessionStatus: SpeechSessionStatus;
  updatedAt: string;

  timecodes?: SpeechTimecode[];
  metrics?: SpeechMetrics;
};
