import Link, { LinkProps } from 'next/link';
import { Logo as LogoSvg } from '../../assets/svg';
import { ROUTER_PATHS } from '../../const';
import { cn } from '../../lib/utils';

type LogoProps = Omit<LinkProps, 'href'> & {
  className?: string;
  href?: string;
};

export const Logo = ({ className, ...props }: LogoProps) => {
  return (
    <Link
      className={cn(
        'flex items-center gap-2 transition-opacity hover:opacity-80',
        className
      )}
      {...props}
      href={ROUTER_PATHS.HOME}>
      <LogoSvg className="size-8 shrink-0" />
      <span className="text-lg font-semibold tracking-tight">СпокенТок</span>
    </Link>
  );
};
