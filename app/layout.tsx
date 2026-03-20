import type { Metadata } from 'next';
import { GlobalProvider } from '@/app/providers';
import { Header } from '@/widgets/header';
import { inter } from '@/shared/const';
import {
  constructMetadata,
  JsonLd,
  globalJsonLd,
  SITE_NAME,
} from '@/shared/lib/seo';
import { cn } from '@/shared/lib/utils';
import type { DefaultProps } from '@/shared/types';
import '@/shared/styles/index.css';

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
    <html lang="ru" suppressHydrationWarning>
      <body className={cn(inter.variable, 'flex min-h-screen flex-col')}>
        <JsonLd data={globalJsonLd} />
        <GlobalProvider>
          <Header />
          <main className="container flex-1">{children}</main>
        </GlobalProvider>
      </body>
    </html>
  );
}
