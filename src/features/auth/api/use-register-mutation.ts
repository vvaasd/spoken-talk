'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { type User, useUserStore } from '@/entities/user';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import { ROUTER_PATHS } from '@/shared/const';
import type { RegisterSchema } from '../model';

export const useRegisterMutation = () => {
  const { setUser } = useUserStore('setUser');
  const { push, refresh } = useRouter();

  return useMutation({
    mutationFn: async (data: RegisterSchema) => {
      const user = await apiClient<User>(API_ENDPOINTS.AUTH.REGISTER, {
        method: 'POST',
        body: JSON.stringify(data),
      });

      return user;
    },
    onSuccess: (user) => {
      refresh();
      setUser(user);
      push(ROUTER_PATHS.HOME + ROUTER_PATHS.ANALYSIS);
    },
  });
};
