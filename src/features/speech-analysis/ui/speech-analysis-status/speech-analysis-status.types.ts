import type { AnalysisStage, AnalysisStatus } from '@/entities/speech-analysis';

export type SpeechAnalysisStatusProps = {
  status: AnalysisStatus;
  errorStage: AnalysisStage | null;
};
