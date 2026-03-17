import { AuthRedirectProvider } from '@/app/providers';
import type { DefaultProps } from '@/shared/types';

export default function AuthPageLayout({ children }: DefaultProps) {
  return <AuthRedirectProvider>{children}</AuthRedirectProvider>;
}
