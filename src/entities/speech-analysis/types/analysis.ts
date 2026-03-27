export type AnalysisStage = 'send-file' | 'create-analysis' | 'analyzing';
export type AnalysisStatus = 'idle' | AnalysisStage | 'success' | 'error';
