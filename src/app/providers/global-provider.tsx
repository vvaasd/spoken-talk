import type { DefaultProps } from '@/shared/types';
import { AuthProvider } from './auth-provider';
import { QueryProvider } from './query-provider';

export const GlobalProvider = ({ children }: DefaultProps) => {
  return (
    <QueryProvider>
      <AuthProvider>{children}</AuthProvider>
    </QueryProvider>
  );
};
