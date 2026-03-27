import type { AnalysisStage, AnalysisStatus } from '../types';

export type AnalysisError = {
  stage: AnalysisStage;
  message: string;
};

export type SpeechAnalysisState = {
  file: File | null;
  fileUrl: string | null;
  analysisId: string | null;
  analysisStatus: AnalysisStatus;
  errorStage: AnalysisStage | null;
  pollingErrorsCount: number;
  setFile: (file: File | null) => void;
  resetFile: () => void;
  setAnalysisId: (analysisId: string | null) => void;
  setAnalysisStatus: (analysisStatus: AnalysisStatus) => void;
  setErrorStage: (stage: AnalysisStage) => void;
  incrementPollingErrorsCount: () => void;
  resetPollingErrorsCount: () => void;
  resetAnalysis: () => void;
  resetStore: () => void;
};
