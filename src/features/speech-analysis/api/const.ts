export const SPEECH_ANALYSIS_QUERY_KEYS = {
  all: ['speech-analysis'] as const,
  analysis: (analysisId: string) =>
    [...SPEECH_ANALYSIS_QUERY_KEYS.all, 'analysis', analysisId] as const,
};
