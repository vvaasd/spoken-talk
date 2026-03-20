'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { FormProvider, useForm } from 'react-hook-form';
import { ROUTER_PATHS } from '@/shared/const';
import { RHFInput, RHFError, RHFCheckbox } from '@/shared/ui';
import {
  Button,
  Card,
  Label,
  Field,
  FieldLabel,
  FieldContent,
} from '@/shared/ui/kit';
import { useRegisterMutation } from '../../api';
import { registerSchema, type RegisterSchema } from '../../model';

export const RegisterForm = () => {
  const methods = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    mode: 'onSubmit',
    criteriaMode: 'all',
    shouldUseNativeValidation: false,
    shouldUnregister: true,
    shouldFocusError: true,
    defaultValues: {
      email: '',
      password: '',
      nickname: '',
    },
  });

  const {
    formState: { errors },
    handleSubmit,
  } = methods;
  const { mutate, isPending, error: mutationError } = useRegisterMutation();

  const onSubmit = (data: RegisterSchema) => {
    mutate(data);
  };

  return (
    <Card>
      <div className="flex flex-col space-y-1.5 p-6 text-center">
        <h3 className="text-2xl font-semibold tracking-tight">
          Создать аккаунт
        </h3>
        <p className="text-muted-foreground text-sm">
          Заполните данные для регистрации
        </p>
      </div>
      <div className="p-6 pt-0">
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Field>
              <FieldLabel>Ваше имя (необязательно)</FieldLabel>
              <FieldContent>
                <RHFInput
                  name="nickname"
                  type="text"
                  placeholder="Имя или псевдоним"
                />
                <RHFError error={errors.nickname} />
              </FieldContent>
            </Field>

            <Field>
              <FieldLabel>Email</FieldLabel>
              <FieldContent>
                <RHFInput
                  name="email"
                  type="email"
                  placeholder="mail@yandex.ru"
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
                  <RHFCheckbox name="policy" id="policy" />
                  <Label
                    htmlFor="policy"
                    className="text-muted-foreground cursor-pointer text-xs leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Я подтверждаю, что я&nbsp;согласен с&nbsp;Политикой
                    обработки персональных данных и&nbsp;даю согласие
                    на&nbsp;обработку персональных данных
                  </Label>
                </div>
                <RHFError error={errors.policy} />
              </FieldContent>
            </Field>

            {mutationError && (
              <div className="text-destructive text-sm">
                {mutationError.message || 'Ошибка регистрации'}
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isPending}
              isLoading={isPending}>
              Зарегистрироваться
            </Button>
          </form>
        </FormProvider>
      </div>
      <div className="flex flex-col items-center gap-2 p-6 pt-0">
        <div className="text-muted-foreground text-sm">
          Уже есть аккаунт?{' '}
          <Link
            href={`/${ROUTER_PATHS.LOGIN}`}
            className="text-primary font-medium hover:underline">
            Войти
          </Link>
        </div>
      </div>
    </Card>
  );
};
