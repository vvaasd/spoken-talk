import { LogIn } from 'lucide-react';
import Link from 'next/link';
import { ROUTER_PATHS } from '@/shared/const';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/kit';
import type { AuthLinksProps } from './auth-links.types';

export const AuthLinks = ({ className }: AuthLinksProps) => {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Button variant="ghost" asChild>
        <Link href={ROUTER_PATHS.HOME + ROUTER_PATHS.LOGIN}>Вход</Link>
      </Button>
      <Button asChild size="lg">
        <Link href={ROUTER_PATHS.HOME + ROUTER_PATHS.REGISTER}>
          <LogIn className="mr-2 size-4" />
          Регистрация
        </Link>
      </Button>
    </div>
  );
};
