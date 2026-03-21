import type { Metadata } from 'next';
import { RegisterForm } from '@/features/auth';
import { ROUTER_PATHS } from '@/shared/const';
import { constructMetadata } from '@/shared/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'Регистрация',
  description: 'Создайте новый аккаунт',
  path: ROUTER_PATHS.HOME + ROUTER_PATHS.REGISTER,
});

export default function RegisterPage() {
  return <RegisterForm />;
}
