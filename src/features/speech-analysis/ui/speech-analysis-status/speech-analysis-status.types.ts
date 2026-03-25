import type { AnalysisStage, AnalysisStatus } from '../../types';

export type SpeechAnalysisStatusProps = {
  status: AnalysisStatus;
  errorStage: AnalysisStage | null;
};
