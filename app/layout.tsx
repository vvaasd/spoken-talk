import type { Metadata } from 'next';
import { GlobalProvider } from '@/app/providers';
import { Footer } from '@/widgets/footer';
import { Header } from '@/widgets/header';
import { inter, ROUTER_PATHS } from '@/shared/const';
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
    default: `Умный тренажер публичных выступлений | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'СпокенТок — платформа для анализа и развития ораторских навыков. Загрузите аудио, найдите слова-паразиты и тренируйте речь с помощью ИИ.',
  ogImage: '',
  path: ROUTER_PATHS.HOME,
});

export default function RootLayout({ children }: DefaultProps) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={cn(inter.variable, 'flex min-h-screen flex-col')}>
        <JsonLd data={globalJsonLd} />
        <GlobalProvider>
          <Header />
          <main className="container flex-1 py-8">{children}</main>
          <Footer />
        </GlobalProvider>
      </body>
    </html>
  );
}
