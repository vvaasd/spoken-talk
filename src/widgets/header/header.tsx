'use client';

import { User, LogIn } from 'lucide-react';
import Link from 'next/link';
import { AuthView } from '@/features/auth';
import { ROUTER_PATHS } from '@/shared/const';
import { Logo, ThemeSwitcher } from '@/shared/ui';
import { Button } from '@/shared/ui/kit';
import { HeaderNav } from './ui';

export const Header = () => {
  return (
    <header className="border-border/60 bg-background/95 supports-backdrop-filter:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
      <div className="container flex h-16 items-center justify-between p-0">
        <Logo />

        <HeaderNav />

        <div className="flex items-center gap-4">
          <ThemeSwitcher />

          <AuthView
            fallback={
              <div className="flex items-center gap-2">
                <Button variant="ghost" asChild>
                  <Link href={ROUTER_PATHS.HOME + ROUTER_PATHS.LOGIN}>
                    Вход
                  </Link>
                </Button>
                <Button asChild size="lg">
                  <Link href={ROUTER_PATHS.HOME + ROUTER_PATHS.REGISTER}>
                    <LogIn className="mr-2 h-4 w-4" />
                    Регистрация
                  </Link>
                </Button>
              </div>
            }>
            <Button variant="ghost" size="icon-sm" asChild>
              <Link href={ROUTER_PATHS.PROFILE} aria-label="Профиль">
                <User className="h-5 w-5" />
              </Link>
            </Button>
          </AuthView>
        </div>
      </div>
    </header>
  );
};
