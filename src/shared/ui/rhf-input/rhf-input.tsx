'use client';

import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Controller, useFormContext, type FieldValues } from 'react-hook-form';
import { Input } from '../kit';
import type { RHFInputProps } from './rhf-input.types';

export const RHFInput = <T extends FieldValues>({
  name,
  hasError,
  type,
  ...props
}: RHFInputProps<T>) => {
  const { control } = useFormContext();
  const [showPassword, setShowPassword] = useState(false);

  const isPasswordType = type === 'password';
  let currentType = type;
  if (isPasswordType) {
    currentType = showPassword ? 'text' : 'password';
  }

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <div className="relative w-full">
          <Input
            {...field}
            type={currentType}
            data-empty={!field.value}
            data-error={hasError}
            value={field.value ?? ''}
            className={isPasswordType ? 'pr-10' : ''}
            {...props}
          />
          {isPasswordType && (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="text-muted-foreground hover:text-foreground focus-visible:ring-ring absolute top-0 right-0 flex h-full w-10 items-center justify-center rounded-r-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
              title={showPassword ? 'Скрыть пароль' : 'Показать пароль'}>
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          )}
        </div>
      )}
    />
  );
};
