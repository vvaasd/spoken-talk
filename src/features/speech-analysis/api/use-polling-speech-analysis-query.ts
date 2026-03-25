import { useQuery } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import type {
  GetSpeechAnalysisRequest,
  GetSpeechAnalysisResponse,
} from '../types';
import { SPEECH_ANALYSIS_QUERY_KEYS, POLLING_INTERVAL } from './const';

export const usePollingSpeechAnalysisQuery = (
  { analysisId }: GetSpeechAnalysisRequest,
  onPollingError?: (err: unknown) => void
) => {
  const params = new URLSearchParams({ analysisId });

  return useQuery({
    queryKey: [SPEECH_ANALYSIS_QUERY_KEYS.analysis(analysisId)],
    queryFn: async () => {
      try {
        const data = await apiClient<GetSpeechAnalysisResponse>(
          `${API_ENDPOINTS.SPEECH_ANALYSIS.GET}?${params.toString()}`,
          {
            method: 'GET',
          }
        );

        return data;
      } catch (error) {
        onPollingError?.(error);
        throw error;
      }
    },
    enabled: Boolean(analysisId),
    refetchInterval: (query) => {
      const data = query.state.data;
      if (data && data.analysisStatus !== 'PENDING') {
        return false;
      }
      return POLLING_INTERVAL;
    },
    refetchOnWindowFocus: false,
  });
};
