import type { Metadata } from 'next';
import Link from 'next/link';
import { ROUTER_PATHS } from '@/shared/const';
import { constructMetadata } from '@/shared/lib/seo';
import { Button } from '@/shared/ui/kit';

export const metadata: Metadata = constructMetadata({
  title: 'Страница не найдена',
  description: 'Запрошенная страница не существует.',
  path: '/404',
});

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-4rem-4rem-1px-5rem-1px)] flex-1 flex-col items-center justify-center py-20 text-center">
      <h1 className="text-primary mb-4 text-8xl font-bold tracking-tighter">
        404
      </h1>
      <h2 className="mb-4 text-2xl font-semibold tracking-tight">
        Страница не найдена
      </h2>
      <p className="text-muted-foreground mb-8 text-sm">
        Возможно, она была удалена, перемещена, или вы просто ошиблись в адресе.
      </p>
      <Button asChild size="lg">
        <Link href={ROUTER_PATHS.HOME}>На главную</Link>
      </Button>
    </div>
  );
}
