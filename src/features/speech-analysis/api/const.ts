export const SPEECH_ANALYSIS_QUERY_KEYS = {
  all: ['speech-analysis'] as const,
  session: (sessionId: string) =>
    [...SPEECH_ANALYSIS_QUERY_KEYS.all, 'session', sessionId] as const,
};
