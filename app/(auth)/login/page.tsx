import type { Metadata } from 'next';
import { LoginForm } from '@/features/auth';
import { ROUTER_PATHS } from '@/shared/const';
import { constructMetadata } from '@/shared/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'Вход',
  description: 'Войдите в свой аккаунт',
  path: ROUTER_PATHS.HOME + ROUTER_PATHS.LOGIN,
});

export default function LoginPage() {
  return <LoginForm />;
}
