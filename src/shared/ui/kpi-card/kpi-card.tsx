import { cn } from '../../lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '../kit';
import type { KpiCardProps } from './kpi-card.types';

export const KpiCard = ({
  title,
  icon: Icon,
  value,
  valueLabel,
  subtitle,
  footer,
  visualElement,
  sideMarker,
  className,
  valueClassName,
}: KpiCardProps) => {
  return (
    <Card
      className={cn(
        'border-border/50 group hover:border-primary/20 relative flex min-h-[140px] flex-col justify-between overflow-hidden shadow-sm transition-all hover:shadow-md',
        className
      )}>
      {sideMarker}
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-muted-foreground text-sm font-medium">
          {title}
        </CardTitle>
        {Icon && (
          <Icon className="text-primary h-4 w-4 opacity-60 transition-opacity group-hover:opacity-100" />
        )}
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        {visualElement && (
          <div className="flex flex-1 items-center justify-center py-4">
            {visualElement}
          </div>
        )}
        <div className="mt-auto">
          <div className="flex items-baseline gap-2">
            <div
              className={cn(
                'text-3xl font-semibold tracking-tight',
                valueClassName
              )}>
              {value}
            </div>
            {valueLabel && (
              <span className="text-muted-foreground text-sm font-medium">
                {valueLabel}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-muted-foreground mt-1 text-xs">{subtitle}</p>
          )}
          {footer}
        </div>
      </CardContent>
    </Card>
  );
};
