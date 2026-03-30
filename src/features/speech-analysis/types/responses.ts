import type {
  SpeechTimecode,
  SpeechAnalysisStatus,
  SpeechMetrics,
} from '@/entities/speech-analysis';

export type NewSpeechAnalysisResponse = {
  analysisId: string;
};

export type GetSpeechAnalysisResponse = {
  analysisId: string;
  analysisStatus: SpeechAnalysisStatus;
  updatedAt: string;

  timecodes?: SpeechTimecode[];
  metrics?: SpeechMetrics;
};
