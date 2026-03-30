'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '@/shared/const';
import { cn } from '@/shared/lib/utils';

export const HeaderNav = () => {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-6 md:flex">
      {NAV_LINKS.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={cn(
            'hover:text-primary text-sm font-medium transition-colors',
            pathname === href ? 'text-foreground' : 'text-foreground/60'
          )}>
          {label}
        </Link>
      ))}
    </nav>
  );
};
