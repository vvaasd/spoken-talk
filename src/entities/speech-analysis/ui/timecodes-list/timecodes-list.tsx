import { cn } from '@/shared/lib/utils';
import { Skeleton } from '@/shared/ui/kit';
import { TimecodeBadge } from '../../ui';
import { SKELETON_WIDTHS, TIMECODE_TIME_OFFSET } from './timecodes-list.const';
import type { TimecodesListProps } from './timecodes-list.types';

export const TimecodesList = ({
  timecodes,
  onTimecodeClick,
  loading,
}: TimecodesListProps) => {
  const handleClick = (start: number) => {
    onTimecodeClick?.(Math.max(0, start - TIMECODE_TIME_OFFSET));
  };

  return (
    <ul className={'flex flex-wrap gap-1'}>
      {loading
        ? Array.from({ length: 7 }).map((_, index) => (
            <li key={index}>
              <Skeleton
                className={cn(
                  'border-red h-5 w-10 border',
                  SKELETON_WIDTHS[index % SKELETON_WIDTHS.length]
                )}
              />
            </li>
          ))
        : timecodes.map(({ start, type, content }) => (
            <li key={start}>
              <TimecodeBadge
                type={type}
                content={content}
                onClick={() => handleClick(start)}
              />
            </li>
          ))}
    </ul>
  );
};
