'use client';

import { useSessionQuery } from '@/entities/user';
import type { DefaultProps } from '@/shared/types';

export const AuthProvider = ({ children }: DefaultProps) => {
  const { isLoading } = useSessionQuery();

  if (isLoading) {
    return null;
  }

  return children;
};
