import { useMutation } from '@tanstack/react-query';
import { type User, useUserStore } from '@/entities/user';
import { API_PATHS, apiClient } from '@/shared/api';
import type { LoginSchema } from '../model';

export const useLoginMutation = () => {
  const setUser = useUserStore((state) => state.setUser);

  return useMutation({
    mutationFn: async (data: LoginSchema) => {
      const user = await apiClient<User>(API_PATHS.AUTH.LOGIN, {
        method: 'POST',
        body: JSON.stringify(data),
      });

      return user;
    },
    onSuccess: (user) => {
      setUser(user);
    },
  });
};
