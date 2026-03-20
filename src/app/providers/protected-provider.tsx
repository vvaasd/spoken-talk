'use client';

import { useAuthState } from '@/features/auth';
import type { DefaultProps } from '@/shared/types';

export const ProtectedProvider = ({ children }: DefaultProps) => {
  const { isLoading, isAuth } = useAuthState();

  if (isLoading || !isAuth) {
    return null;
  }

  return children;
};
