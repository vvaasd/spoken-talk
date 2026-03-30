import { User } from 'lucide-react';
import Link from 'next/link';
import { AuthView, AuthLinks } from '@/features/auth';
import { ROUTER_PATHS } from '@/shared/const';
import { Logo, ThemeSwitcher } from '@/shared/ui';
import { Button, Skeleton } from '@/shared/ui/kit';
import { HeaderNav } from './ui';

export const Header = () => {
  return (
    <header className="border-border/60 bg-background/95 supports-backdrop-filter:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Logo />

        <HeaderNav />

        <div className="flex items-center gap-4">
          <ThemeSwitcher />

          <AuthView
            skeleton={<Skeleton className="h-9 w-51" />}
            fallback={<AuthLinks />}>
            <Button variant="ghost" size="icon-sm" asChild>
              <Link
                href={ROUTER_PATHS.HOME + ROUTER_PATHS.PROFILE}
                aria-label="Профиль">
                <User className="h-5 w-5" />
              </Link>
            </Button>
          </AuthView>
        </div>
      </div>
    </header>
  );
};
