import { UserStats } from '@/widgets/user-stats';
import { constructMetadata } from '@/shared/lib/seo';

export const metadata = constructMetadata({
  title: 'Профиль',
  description: 'Личный кабинет и статистика анализа речи',
});

export default function ProfilePage() {
  return (
    <main className="container py-10">
      <h1 className="mb-8 text-3xl font-bold tracking-tight">Мой профиль</h1>
      <UserStats />
    </main>
  );
}
