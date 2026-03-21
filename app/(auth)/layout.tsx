import { AuthRedirectProvider } from '@/app/providers';
import type { DefaultProps } from '@/shared/types';

export default function AuthLayout({ children }: DefaultProps) {
  return (
    <AuthRedirectProvider>
      <div className="flex min-h-[calc(100vh-4rem-4rem-1px-5rem-1px)] items-center justify-center">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </AuthRedirectProvider>
  );
}
