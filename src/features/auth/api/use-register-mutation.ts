import { useMutation } from '@tanstack/react-query';
import { type User, useUserStore } from '@/entities/user';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import type { RegisterSchema } from '../model';

export const useRegisterMutation = () => {
  const setUser = useUserStore((state) => state.setUser);

  return useMutation({
    mutationFn: async (data: RegisterSchema) => {
      const user = await apiClient<User>(API_ENDPOINTS.AUTH.REGISTER, {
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
