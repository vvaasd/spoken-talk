'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  loginSchema,
  useLoginMutation,
  type LoginSchema,
} from '@/features/auth'; // Укажите ваш путь к файлу со схемой

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const { mutate } = useLoginMutation();

  const onSubmit = (data: LoginSchema) => {
    console.log('Данные логина:', data);
    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3>Вход</h3>

      <div>
        <label>Email: </label>
        <input type="email" {...register('email')} />
        {errors.email && (
          <span style={{ color: 'red' }}>{errors.email.message}</span>
        )}
      </div>

      <div>
        <label>Password: </label>
        <input type="password" {...register('password')} />
        {errors.password && (
          <span style={{ color: 'red' }}>{errors.password.message}</span>
        )}
      </div>

      <button type="submit">Войти</button>
    </form>
  );
}
