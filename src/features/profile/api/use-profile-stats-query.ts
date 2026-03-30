import { useQuery } from '@tanstack/react-query';
import { USER_QUERY_KEYS } from '@/entities/user';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import type { GetUserStatsResponse } from '../types';
import { PROFILE_STALE_TIME } from './const';

export const useProfileStatsQuery = () => {
  return useQuery({
    queryKey: USER_QUERY_KEYS.profile(),
    queryFn: async () => {
      const data = await apiClient<GetUserStatsResponse>(
        API_ENDPOINTS.USER.PROFILE,
        { method: 'GET' }
      );
      return data;
    },
    staleTime: PROFILE_STALE_TIME,
    retry: 1,
  });
};
