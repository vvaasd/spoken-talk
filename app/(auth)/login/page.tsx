'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  loginSchema,
  useLoginMutation,
  type LoginInput,
  type LoginSchema,
} from '@/features/auth';

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const { mutate } = useLoginMutation();

  const onSubmit = (data: LoginInput) => {
    console.log('Данные логина:', data);
    mutate(data as LoginSchema);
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

      <div>
        <label>
          <input type="checkbox" {...register('rememberMe')} />
          Запомнить меня
        </label>
      </div>

      <button type="submit">Войти</button>
    </form>
  );
}
