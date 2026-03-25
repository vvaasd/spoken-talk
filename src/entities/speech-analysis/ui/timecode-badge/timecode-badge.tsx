import { cn } from '@/shared/lib/utils';
import { Badge } from '@/shared/ui/kit';
import type { TimecodeBadgeProps } from './timecode-badge.types';

export const TimecodeBadge = ({
  type,
  content,
  onClick,
}: TimecodeBadgeProps) => {
  let text = '...';

  if (content) {
    text = content;
  }
  if (type === 'long-pause') {
    text = 'длинная пауза';
  }

  text = `[${text}]`;

  return (
    <Badge
      asChild
      variant={'outline'}
      className={cn('cursor-pointer focus-visible:outline-none', {
        'bg-chart-1 text-chart-5': type !== 'word',
      })}>
      <button type="button" onClick={onClick}>
        {text}
      </button>
    </Badge>
  );
};
