'use client';

import Link from 'next/link';
import { useLogoutMutation } from '@/features/auth';
import { useUserStore } from '@/entities/user';

export default function Profile() {
  const { isAuth, user } = useUserStore();
  const { mutate } = useLogoutMutation();

  return (
    <div>
      <h1>PROFILE</h1>
      <p>isAuth: {isAuth}</p>
      <p>user: {JSON.stringify(user) || null}</p>
      <p>
        <Link href={'/'}>home</Link>
      </p>
      <p>
        <Link href={'/register'}>register</Link>
      </p>
      <p>
        <Link href={'/login'}>login</Link>
      </p>
      <button
        onClick={() => {
          mutate();
        }}>
        LOGOUT
      </button>
    </div>
  );
}
