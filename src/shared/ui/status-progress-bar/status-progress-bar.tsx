import { cn } from '../../lib/utils';
import { Badge } from '../kit';
import type { StatusProgressBarProps } from './status-progress-bar.types';

export const StatusProgressBar = ({
  value,
  allowedLimit,
  maxDisplayValue = 20,
}: StatusProgressBarProps) => {
  const visualValue = Math.min(value, maxDisplayValue);
  const markerPosition = (visualValue / maxDisplayValue) * 100;

  const isGood = value <= allowedLimit;
  const isWarning = value > allowedLimit && value <= allowedLimit * 1.5;

  let statusColor = 'bg-rose-500 text-rose-500';
  let statusText = 'Требует внимания';

  if (isGood) {
    statusColor = 'bg-emerald-500 text-emerald-500';
    statusText = value === 0 ? 'Отлично' : 'В пределах нормы';
  } else if (isWarning) {
    statusColor = 'bg-amber-500 text-amber-500';
    statusText = 'На границе нормы';
  }

  const goodZonePercent = Math.min((allowedLimit / maxDisplayValue) * 100, 100);

  return (
    <div className="mt-4 flex flex-col gap-3">
      <div className="bg-muted relative h-2.5 w-full overflow-hidden rounded-full">
        <div
          className="absolute top-0 bottom-0 left-0 bg-emerald-500/20"
          style={{ width: `${goodZonePercent}%` }}
        />
        <div
          className="absolute top-0 bottom-0 bg-rose-500/20"
          style={{ left: `${goodZonePercent}%`, right: 0 }}
        />

        <div
          className={cn(
            'absolute top-0 bottom-0 rounded-full transition-all duration-500',
            statusColor.split(' ')[0]
          )}
          style={{ width: `${markerPosition}%`, minWidth: '4px' }}
        />
      </div>

      <div className="flex items-center justify-between text-xs font-medium">
        <Badge
          variant="outline"
          className={cn('bg-background', statusColor.split(' ')[1])}>
          {statusText}
        </Badge>
        <span className="text-muted-foreground">{value.toFixed(1)}%</span>
      </div>
    </div>
  );
};
