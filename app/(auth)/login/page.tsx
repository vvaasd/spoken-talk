import type { Metadata } from 'next';
import { LoginForm } from '@/features/auth';
import { constructMetadata } from '@/shared/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'Вход',
  description: 'Войдите в свой аккаунт',
});

export default function LoginPage() {
  return <LoginForm />;
}
