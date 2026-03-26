'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useUserStore } from '@/entities/user';
import { ROUTER_PATHS } from '@/shared/const';
import type { DefaultProps } from '@/shared/types';

export const AuthRedirectProvider = ({ children }: DefaultProps) => {
  const { push } = useRouter();
  const { isAuth } = useUserStore('isAuth');

  useEffect(() => {
    if (isAuth) {
      push(ROUTER_PATHS.HOME + ROUTER_PATHS.ANALYSIS);
    }
  }, [isAuth, push]);

  if (isAuth) {
    return null;
  }

  return children;
};
