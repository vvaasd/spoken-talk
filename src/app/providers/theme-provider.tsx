'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import type { DefaultProps } from '@/shared/types';

export function ThemeProvider({ children }: DefaultProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange>
      {children}
    </NextThemesProvider>
  );
}
