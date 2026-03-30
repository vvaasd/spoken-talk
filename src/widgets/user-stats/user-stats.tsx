'use client';

import dynamic from 'next/dynamic';
import { useProfileStatsQuery } from '@/features/profile';
import { Card } from '@/shared/ui/kit';
import { Skeleton } from '@/shared/ui/kit';
import { SpeechAnalysisHistoryList } from './ui/speech-analysis-history-list/speech-analysis-history-list';
import { UserCard } from './ui/user-card/user-card';
import { UserKpi } from './ui/user-kpi/user-kpi';

const SkeletonChart = () => (
  <div className="h-[320px] w-full">
    <Skeleton className="h-full w-full" />
  </div>
);

const CompositionPieChart = dynamic(
  () =>
    import('./ui/composition-pie-chart/composition-pie-chart').then(
      (mod) => mod.CompositionPieChart
    ),
  { loading: () => <SkeletonChart />, ssr: false }
);

const SkillsRadarChart = dynamic(
  () =>
    import('./ui/skills-radar-chart/skills-radar-chart').then(
      (mod) => mod.SkillsRadarChart
    ),
  { loading: () => <SkeletonChart />, ssr: false }
);

const ProgressLineChart = dynamic(
  () =>
    import('./ui/progress-line-chart/progress-line-chart').then(
      (mod) => mod.ProgressLineChart
    ),
  { loading: () => <SkeletonChart />, ssr: false }
);

const WpmCorridorChart = dynamic(
  () =>
    import('./ui/wpm-corridor-chart/wpm-corridor-chart').then(
      (mod) => mod.WpmCorridorChart
    ),
  { loading: () => <SkeletonChart />, ssr: false }
);

export const UserStats = () => {
  const { data } = useProfileStatsQuery();

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="bg-card text-card-foreground overflow-hidden rounded-xl border shadow-sm">
        <div className="flex flex-col gap-8 p-6 md:flex-row md:gap-12 md:p-8">
          <div className="md:w-1/3">
            <UserCard />
          </div>
          <UserKpi />
        </div>
      </div>

      {/* Блок 1: Динамика развития */}
      <section>
        <h2 className="mb-5 text-xl font-semibold tracking-tight">
          Динамика развития
        </h2>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-5">
            <h3 className="text-muted-foreground mb-3 text-sm font-medium">
              Твой прогресс
            </h3>
            {data?.history ? (
              <ProgressLineChart history={data.history} />
            ) : (
              <SkeletonChart />
            )}
          </Card>

          <Card className="p-5">
            <h3 className="text-muted-foreground mb-3 text-sm font-medium">
              Коридор темпа речи
            </h3>
            {data?.history ? (
              <WpmCorridorChart history={data.history} />
            ) : (
              <SkeletonChart />
            )}
          </Card>
        </div>
      </section>

      {/* Блок 3: Детальная аналитика */}
      <section>
        <h2 className="mb-5 text-xl font-semibold tracking-tight">
          Детальная аналитика
        </h2>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-5">
            <h3 className="text-muted-foreground mb-3 text-sm font-medium">
              Радар навыков
            </h3>
            {data?.charts?.skills ? (
              <SkillsRadarChart skills={data.charts.skills} />
            ) : (
              <SkeletonChart />
            )}
          </Card>

          <Card className="p-5">
            <h3 className="text-muted-foreground mb-3 text-sm font-medium">
              Состав речи
            </h3>
            {data?.charts?.composition ? (
              <CompositionPieChart composition={data.charts.composition} />
            ) : (
              <SkeletonChart />
            )}
          </Card>
        </div>
      </section>

      {/* Блок 4: История сессий */}
      <section>
        <h2 className="mb-5 text-xl font-semibold tracking-tight">
          История сессий
        </h2>
        {data?.history && <SpeechAnalysisHistoryList history={data.history} />}
      </section>
    </div>
  );
};
