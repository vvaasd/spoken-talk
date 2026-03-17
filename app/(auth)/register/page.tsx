'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  registerSchema,
  type RegisterSchema,
  useRegisterMutation,
} from '@/features/auth';

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  const { mutate } = useRegisterMutation();

  const onSubmit = (data: RegisterSchema) => {
    console.log('Данные регистрации:', data);
    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3>Регистрация</h3>

      <div>
        <label>Email: </label>
        <input type="email" {...register('email')} />
        {errors.email && (
          <span style={{ color: 'red' }}>{errors.email.message}</span>
        )}
      </div>

      <div>
        <label>Пароль: </label>
        <input type="password" {...register('password')} />
        {errors.password && (
          <span style={{ color: 'red' }}>{errors.password.message}</span>
        )}
      </div>

      <div>
        <label>Никнейм (необязательно): </label>
        <input type="text" {...register('nickname')} />
        {errors.nickname && (
          <span style={{ color: 'red' }}>{errors.nickname.message}</span>
        )}
      </div>

      <div>
        <label>
          <input type="checkbox" {...register('policy')} />
          Согласен с политикой
        </label>
        {errors.policy && (
          <span style={{ color: 'red' }}>{errors.policy.message}</span>
        )}
      </div>

      <button type="submit">Зарегистрироваться</button>
    </form>
  );
}
