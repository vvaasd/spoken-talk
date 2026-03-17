import { Geist, Geist_Mono } from 'next/font/google';
import { cn } from '@/shared/lib/utils';
import type { DefaultProps } from '@/shared/types';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});
export const FontsProvider = ({ children }: DefaultProps) => {
  return (
    <div
      className={cn(geistSans.className, geistMono.className, 'antialiased')}>
      {children}
    </div>
  );
};
