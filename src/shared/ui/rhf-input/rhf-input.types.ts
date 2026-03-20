import type { RHFElementProps } from '../../types';

export type RHFInputProps<T> = React.ComponentProps<'input'> &
  RHFElementProps<T>;
