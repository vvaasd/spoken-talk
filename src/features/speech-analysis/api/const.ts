export const SPEECH_ANALYSIS_QUERY_KEYS = {
  all: ['speech-analysis'] as const,
  analysis: (analysisId: string) =>
    [...SPEECH_ANALYSIS_QUERY_KEYS.all, 'analysis', analysisId] as const,
};

export const MAX_POLLING_ERRORS = 3;
export const POLLING_INTERVAL = 3000;
