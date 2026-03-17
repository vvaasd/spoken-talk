import type { HTMLAttributes } from 'react';

export type HTMLProps<T = HTMLElement> = HTMLAttributes<T>;

export type DefaultProps = {
  className?: HTMLProps['className'];
  children?: HTMLProps['children'];
};
