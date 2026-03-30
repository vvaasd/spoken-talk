import type { ImageProps } from 'next/image';

export type ImageFigureProps = ImageProps & {
  caption?: string;
  hasShadow?: boolean;
};
