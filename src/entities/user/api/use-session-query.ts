import { useQuery } from '@tanstack/react-query';
import { apiClient, API_PATHS } from '@/shared/api';
import { useUserStore } from '../model';
import { User } from '../types';

export const useSessionQuery = () => {
  const setUser = useUserStore((state) => state.setUser);

  return useQuery({
    queryKey: [],
    queryFn: async () => {
      try {
        const user = await apiClient<User>(API_PATHS.USER.ME, {
          method: 'GET',
        });

        setUser(user);
        return user;
      } catch (error) {
        setUser(null);
        throw error;
      }
    },
    retry: false,
    refetchOnWindowFocus: false,
  });
};
