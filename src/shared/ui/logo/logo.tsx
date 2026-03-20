import Link, { LinkProps } from 'next/link';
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
      <div className="bg-primary/10 flex size-8 shrink-0 items-center justify-center rounded-lg">
        <div className="bg-primary size-4 rounded-sm" />
      </div>
      <span className="text-lg font-semibold tracking-tight">СпокенТок</span>
    </Link>
  );
};
