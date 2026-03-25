import { useMutation } from '@tanstack/react-query';
import { useUserStore } from '@/entities/user';
import { API_ENDPOINTS, apiClient } from '@/shared/api';

export const useLogoutMutation = () => {
  const { setUser } = useUserStore('setUser');

  return useMutation({
    mutationFn: async () => {
      await apiClient(API_ENDPOINTS.AUTH.LOGOUT, {
        method: 'POST',
      });
    },
    onSuccess: () => {
      setUser(null);
    },
  });
};
