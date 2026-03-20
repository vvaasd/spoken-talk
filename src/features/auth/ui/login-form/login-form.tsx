'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { FormProvider, useForm } from 'react-hook-form';
import { ROUTER_PATHS } from '@/shared/const';
import { RHFInput, RHFError, RHFCheckbox } from '@/shared/ui';
import { Button, Card, Field, FieldLabel, FieldContent } from '@/shared/ui/kit';
import { useLoginMutation } from '../../api';
import { loginSchema, type LoginSchema } from '../../model';

export const LoginForm = () => {
  const methods = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', rememberMe: false },
    mode: 'onSubmit',
    criteriaMode: 'all',
    shouldUseNativeValidation: false,
    shouldUnregister: true,
    shouldFocusError: true,
  });

  const {
    formState: { errors },
    handleSubmit,
  } = methods;
  const { mutate, isPending, error: mutationError } = useLoginMutation();

  const onSubmit = (data: LoginSchema) => {
    mutate(data);
  };

  return (
    <Card>
      <div className="flex flex-col space-y-1.5 p-6 text-center">
        <h3 className="text-2xl font-semibold tracking-tight">
          С возвращением!
        </h3>
        <p className="text-muted-foreground text-sm">
          Введите свою почту, чтобы войти в аккаунт
        </p>
      </div>
      <div className="p-6 pt-0">
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Field>
              <FieldLabel>Email</FieldLabel>
              <FieldContent>
                <RHFInput
                  name="email"
                  type="email"
                  placeholder="mail@example.com"
                />
                <RHFError error={errors.email} />
              </FieldContent>
            </Field>

            <Field>
              <FieldLabel>Пароль</FieldLabel>
              <FieldContent>
                <RHFInput name="password" type="password" />
                <RHFError error={errors.password} />
              </FieldContent>
            </Field>

            <Field>
              <FieldContent>
                <div className="mt-2 flex items-center gap-2">
                  <RHFCheckbox name="rememberMe" id="rememberMe" />
                  <label
                    htmlFor="rememberMe"
                    className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Запомнить меня
                  </label>
                </div>
              </FieldContent>
            </Field>

            {mutationError && (
              <div className="text-destructive text-xs font-medium">
                {mutationError.message || 'Ошибка авторизации'}
              </div>
            )}

            <Button
              size="lg"
              type="submit"
              className="w-full"
              disabled={isPending}
              isLoading={isPending}>
              Войти
            </Button>
          </form>
        </FormProvider>
      </div>
      <div className="flex flex-col items-center gap-2 p-6 pt-0">
        <div className="text-muted-foreground text-sm">
          Нет аккаунта?{' '}
          <Link
            href={`/${ROUTER_PATHS.REGISTER}`}
            className="text-primary font-medium hover:underline">
            Зарегистрироваться
          </Link>
        </div>
      </div>
    </Card>
  );
};
