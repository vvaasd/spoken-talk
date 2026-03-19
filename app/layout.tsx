import type { Metadata } from 'next';
import { GlobalProvider } from '@/app/providers';
import { geistSans, geistMono } from '@/shared/const';
import {
  constructMetadata,
  JsonLd,
  globalJsonLd,
  SITE_NAME,
} from '@/shared/lib/seo';
import { cn } from '@/shared/lib/utils';
import type { DefaultProps } from '@/shared/types';

export const metadata: Metadata = constructMetadata({
  title: {
    default: `Прокачай свою речь | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: '',
  ogImage: '',
  path: '/',
});

export default function RootLayout({ children }: DefaultProps) {
  return (
    <html lang="ru">
      <body
        className={cn(geistSans.variable, geistMono.variable, 'antialiased')}>
        <JsonLd data={globalJsonLd} />
        <GlobalProvider>{children}</GlobalProvider>
      </body>
    </html>
  );
}
