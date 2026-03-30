import type { Path } from 'react-hook-form';

export type RHFElementProps<T> = {
  name: Path<T>;
  hasError?: boolean;
};
