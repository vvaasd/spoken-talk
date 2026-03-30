import { useMutation } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import type {
  NewSpeechAnalysisRequest,
  NewSpeechAnalysisResponse,
} from '../types';

export const useNewSpeechAnalysisMutation = () => {
  return useMutation({
    mutationFn: async (data: NewSpeechAnalysisRequest) => {
      const response = await apiClient<NewSpeechAnalysisResponse>(
        API_ENDPOINTS.SPEECH_ANALYSIS.NEW,
        {
          method: 'POST',
          body: JSON.stringify(data),
        }
      );

      return response;
    },
  });
};
