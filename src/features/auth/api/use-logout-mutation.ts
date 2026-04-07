'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useSpeechAnalysisStore } from '@/entities/speech-analysis';
import { USER_QUERY_KEYS, useUserStore } from '@/entities/user';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import { ROUTER_PATHS } from '@/shared/const';

export const useLogoutMutation = () => {
  const { setUser } = useUserStore('setUser');
  const { resetStore: resetAnalysisStore } =
    useSpeechAnalysisStore('resetStore');
  const { push, refresh } = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await apiClient(API_ENDPOINTS.AUTH.LOGOUT, {
        method: 'POST',
      });
    },
    onSuccess: () => {
      refresh();
      push(ROUTER_PATHS.HOME + ROUTER_PATHS.LOGIN);
      setUser(null);
      resetAnalysisStore();
      queryClient.resetQueries({ queryKey: USER_QUERY_KEYS.all });
    },
  });
};
