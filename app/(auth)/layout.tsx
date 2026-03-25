import { AuthRedirectProvider } from '@/app/providers';
import type { DefaultProps } from '@/shared/types';

export default function AuthLayout({ children }: DefaultProps) {
  return (
    <AuthRedirectProvider>
      <main className="flex flex-1 items-center justify-center py-10">
        <div className="w-full max-w-sm">{children}</div>
      </main>
    </AuthRedirectProvider>
  );
}
