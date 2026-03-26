'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/entities/user';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import { ROUTER_PATHS } from '@/shared/const';

export const useLogoutMutation = () => {
  const { setUser } = useUserStore('setUser');
  const { push } = useRouter();

  return useMutation({
    mutationFn: async () => {
      await apiClient(API_ENDPOINTS.AUTH.LOGOUT, {
        method: 'POST',
      });
    },
    onSuccess: () => {
      setUser(null);
      push(ROUTER_PATHS.HOME + ROUTER_PATHS.LOGIN);
    },
  });
};
