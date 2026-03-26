import { Activity, Clock, Target } from 'lucide-react';
import { PROFILE_STATS_CONFIG, useProfileStatsQuery } from '@/features/profile';
import { SCORING_CONFIG } from '@/entities/speech-analysis';
import { cn } from '@/shared/lib/utils';
import { KpiCard } from '@/shared/ui';
import { Skeleton } from '@/shared/ui/kit';
import { formatDuration } from './user-kpi.lib';
import type { UserKpiProps } from './user-kpi.types';

export const UserKpi = ({ className }: UserKpiProps) => {
  const { data, isLoading } = useProfileStatsQuery();

  const kpi = data?.kpi;

  if (!kpi || isLoading) {
    return <Skeleton className="h-32 w-full" />;
  }

  return (
    <div
      className={cn('grid w-full grid-cols-1 gap-4 sm:grid-cols-3', className)}>
      <KpiCard
        title="Всего сессий"
        value={kpi.totalSessions}
        subtitle={'Успешных записей анализа речи'}
        icon={Activity}
        valueClassName="text-2xl"
      />
      <KpiCard
        title="Часы практики"
        value={formatDuration(kpi.totalPracticeMinutes)}
        subtitle={'Суммарное время'}
        icon={Clock}
        valueClassName="text-2xl"
      />
      <KpiCard
        title="Средний балл"
        value={
          <div className="flex items-baseline gap-1">
            <span className="font-semibold">{kpi.averageScore}</span>
            <span className="text-muted-foreground text-sm font-medium">
              / {SCORING_CONFIG.maxScore}
            </span>
          </div>
        }
        subtitle={`За последние ${PROFILE_STATS_CONFIG.RECENT_HISTORY_ANALYSES} записей`}
        icon={Target}
        valueClassName={cn('text-2xl text-rose-500', {
          'text-amber-500': kpi.averageScore >= SCORING_CONFIG.maxScore * 0.5,
          'text-emerald-500': kpi.averageScore >= SCORING_CONFIG.maxScore * 0.8,
        })}
      />
    </div>
  );
};
