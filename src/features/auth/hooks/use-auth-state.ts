import { useSessionQuery, useUserStore } from '@/entities/user';

export const useAuthState = () => {
  const { isLoading } = useSessionQuery();
  const { isAuth } = useUserStore('isAuth');

  return { isAuth, isLoading };
};
