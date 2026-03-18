'use client';

import Link from 'next/link';
import { API_ENDPOINTS, apiClient } from '@/shared/api';

export default function Home() {
  const handleTestQueue = async () => {
    console.log('🚀 Запускаем лавину запросов...');

    try {
      // Promise.all запускает все запросы в одну и ту же миллисекунду
      const results = await Promise.all([
        apiClient(API_ENDPOINTS.USER.ME, { method: 'GET' }),
        apiClient(API_ENDPOINTS.USER.ME, { method: 'GET' }),
        apiClient(API_ENDPOINTS.USER.ME, { method: 'GET' }),
      ]);

      console.log('✅ Все запросы успешно выполнились:', results);
    } catch (error) {
      console.error('❌ Ошибка в очереди:', error);
    }
  };

  return (
    <div>
      SpokenTalk{process.env.NEXT_PUBLIC_DOMAIN_NAME}
      <Link href={'/login'}>login</Link>
      <Link href={'/register'}>register</Link>
      <Link href={'/profile'}>profile</Link>
      <button onClick={handleTestQueue}>Тест очереди токенов</button>
    </div>
  );
}
