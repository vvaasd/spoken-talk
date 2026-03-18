import { useQuery } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import { useUserStore } from '../model';
import { User } from '../types';
import { USER_QUERY_KEYS } from './const';

export const useSessionQuery = () => {
  const setUser = useUserStore((state) => state.setUser);

  return useQuery({
    queryKey: [USER_QUERY_KEYS.session()],
    queryFn: async () => {
      try {
        const user = await apiClient<User>(API_ENDPOINTS.USER.ME, {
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
