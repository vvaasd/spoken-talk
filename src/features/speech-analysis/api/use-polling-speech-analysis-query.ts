import { useQuery } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import type {
  GetSpeechAnalysisRequest,
  GetSpeechAnalysisResponse,
} from '../types';
import { SPEECH_ANALYSIS_QUERY_KEYS } from './const';

const POLLING_INTERVAL = 3000;

export const usePollingSpeechAnalysisQuery = (
  { analysisId }: GetSpeechAnalysisRequest,
  isPolling: boolean
) => {
  const params = new URLSearchParams({ analysisId });

  return useQuery({
    queryKey: [SPEECH_ANALYSIS_QUERY_KEYS.analysis(analysisId)],
    queryFn: async () => {
      const data = await apiClient<GetSpeechAnalysisResponse>(
        `${API_ENDPOINTS.SPEECH_ANALYSIS.GET}?${params.toString()}`,
        {
          method: 'GET',
        }
      );

      return data;
    },
    enabled: Boolean(analysisId) && isPolling,
    refetchInterval: (query) => {
      const data = query.state.data;
      if (data && data.analysisStatus !== 'PENDING') {
        return false;
      }
      return POLLING_INTERVAL;
    },
  });
};
