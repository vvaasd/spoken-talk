import { Activity } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import {
  GaugeIndicator,
  GaugeTrack,
  GaugeRange,
  GaugeValueText,
  GaugeLabel,
  Gauge,
  Card,
} from '@/shared/ui/kit';
import { SCORING_CONFIG } from '../../const';
import type { SpeechScoreGaugeProps } from './speech-score-gauge.types';

export const SpeechScoreGauge = ({
  score,
  minScore = SCORING_CONFIG.minScore,
  maxScore = SCORING_CONFIG.maxScore,
  className,
}: SpeechScoreGaugeProps) => {
  const getScoreColors = (score: number) => {
    if (score >= maxScore * 0.8)
      return { stroke: 'stroke-emerald-500', text: 'text-emerald-500' };
    if (score >= maxScore * 0.5)
      return { stroke: 'stroke-amber-500', text: 'text-amber-500' };
    return { stroke: 'stroke-rose-500', text: 'text-rose-500' };
  };
  const scoreColors = getScoreColors(score);

  return (
    <Card
      className={cn(
        'bg-card border-border/50 flex min-w-[280px] flex-col items-center justify-center p-8 shadow-sm',
        className
      )}>
      <Gauge
        value={score}
        size={220}
        thickness={14}
        startAngle={-135}
        endAngle={135}>
        <GaugeIndicator>
          <GaugeTrack className="stroke-muted" />
          <GaugeRange
            min={minScore}
            max={maxScore}
            className={scoreColors.stroke}
          />
        </GaugeIndicator>
        <GaugeValueText
          className={cn(
            'text-5xl font-bold tracking-tighter',
            scoreColors.text
          )}
        />
        <GaugeLabel className="text-muted-foreground mt-2 flex items-center gap-1.5 font-sans text-sm font-medium">
          <Activity className="h-4 w-4" />
          Суммарный балл
        </GaugeLabel>
      </Gauge>
    </Card>
  );
};
