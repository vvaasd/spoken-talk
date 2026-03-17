'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div>
      SpokenTalk{process.env.NEXT_PUBLIC_SERVER_URL}
      <Link href={'/login'}>login</Link>
      <Link href={'/register'}>register</Link>
      <Link href={'/profile'}>profile</Link>
    </div>
  );
}
