import plural from 'plural-ru';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/kit';
import { MetricScale } from '@/shared/ui/metric-scale';
import type { SpeechProblemCardProps } from './speech-problem-card.types';

export const SpeechProblemCard = ({
  title,
  count,
  percent,
  allowedPercent,
  pluralWords,
}: SpeechProblemCardProps) => {
  const maxDisplayValue = Math.max(allowedPercent * 3, 10);

  return (
    <Card className="border-border/50 group shadow-sm transition-all duration-300 hover:-translate-y-0.5">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold tracking-tighter">{count}</span>
          <span className="text-muted-foreground text-sm">
            {plural(count, pluralWords[0], pluralWords[1], pluralWords[2])}
          </span>
        </div>
        <p className="text-muted-foreground mt-1 text-xs">
          Это {percent.toFixed(1)}% от всей вашей речи
        </p>
        <MetricScale
          value={percent}
          allowedLimit={allowedPercent}
          maxDisplayValue={maxDisplayValue}
        />
      </CardContent>
    </Card>
  );
};
