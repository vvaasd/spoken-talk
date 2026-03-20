import type { DefaultProps } from '@/shared/types';
import { QueryProvider } from './query-provider';
import { ThemeProvider } from './theme-provider';

export const GlobalProvider = ({ children }: DefaultProps) => {
  return (
    <ThemeProvider>
      <QueryProvider>{children}</QueryProvider>
    </ThemeProvider>
  );
};
