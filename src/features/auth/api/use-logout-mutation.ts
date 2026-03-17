import { useMutation } from '@tanstack/react-query';
import { useUserStore } from '@/entities/user';
import { API_PATHS, apiClient } from '@/shared/api';

export const useLogoutMutation = () => {
  const setUser = useUserStore((state) => state.setUser);

  return useMutation({
    mutationFn: async () => {
      await apiClient(API_PATHS.AUTH.LOGOUT, {
        method: 'POST',
      });
    },
    onSuccess: () => {
      setUser(null);
    },
  });
};
