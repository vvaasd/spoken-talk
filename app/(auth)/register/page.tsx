import type { Metadata } from 'next';
import { RegisterForm } from '@/features/auth';
import { constructMetadata } from '@/shared/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'Регистрация',
  description: 'Создайте новый аккаунт',
});

export default function RegisterPage() {
  return <RegisterForm />;
}
