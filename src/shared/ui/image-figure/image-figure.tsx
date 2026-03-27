import Image from 'next/image';
import { cn } from '../../lib/utils';
import type { ImageFigureProps } from './image-figure.types';

export const ImageFigure = ({
  caption,
  hasShadow,
  className,
  width,
  height,
  alt,
  ...props
}: ImageFigureProps) => {
  return (
    <figure
      className={cn(
        'mx-auto my-8 flex flex-col items-center justify-center',
        className
      )}>
      <Image
        width={width}
        height={height}
        alt={alt}
        className={cn('rounded-lg object-cover', {
          'shadow-md': hasShadow,
        })}
        {...props}
      />
      {caption && (
        <figcaption className="text-muted-foreground mt-3 text-center text-sm italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
