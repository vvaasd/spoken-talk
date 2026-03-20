'use client';

import type { FieldValues } from 'react-hook-form';
import { Controller, useFormContext } from 'react-hook-form';
import { Checkbox } from '../kit';
import type { RHFCheckboxProps } from './rhf-checkbox.types';

export const RHFCheckbox = <T extends FieldValues>({
  name,
  children,
  hasError,
  ...props
}: RHFCheckboxProps<T>) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { value, onChange } }) => (
        <Checkbox
          data-error={hasError}
          checked={Boolean(value)}
          onCheckedChange={onChange}
          {...props}>
          {children}
        </Checkbox>
      )}
    />
  );
};
