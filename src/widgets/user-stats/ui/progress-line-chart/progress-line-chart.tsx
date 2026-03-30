'use client';

import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import type { SpeechAnalysisListItem } from '@/entities/speech-analysis';
import { SCORING_CONFIG } from '@/entities/speech-analysis';
import { EmptyData } from '@/shared/ui/empty-data';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/shared/ui/kit';

const METRIC_OPTIONS = [
  { key: 'overallScore', label: 'Общий балл ', color: 'oklch(0.65 0.2 265)' },
  {
    key: 'parasitePercent',
    label: 'Слова-паразиты ',
    color: 'oklch(0.65 0.2 15)',
  },
  {
    key: 'pausesPercent',
    label: 'Длинные паузы ',
    color: 'oklch(0.75 0.15 85)',
  },
  {
    key: 'badIntonationPercent',
    label: 'Неподходящая интонация ',
    color: 'oklch(0.72 0.17 55)',
  },
] as const;

type MetricKey = (typeof METRIC_OPTIONS)[number]['key'];

type ProgressLineChartProps = {
  history: SpeechAnalysisListItem[];
};

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'short',
  }).format(new Date(date));
};

export const ProgressLineChart = ({ history }: ProgressLineChartProps) => {
  const [activeMetric, setActiveMetric] = useState<MetricKey>('overallScore');

  const currentOption = METRIC_OPTIONS.find((o) => o.key === activeMetric)!;

  const chartConfig: ChartConfig = {
    [activeMetric]: {
      label: currentOption.label,
      color: currentOption.color,
    },
  };

  const chartData = history.map((item) => ({
    date: formatDate(item.createdAt),
    [activeMetric]: item[activeMetric],
  }));

  if (chartData.length === 0) {
    return <EmptyData />;
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {METRIC_OPTIONS.map((option) => (
          <button
            key={option.key}
            onClick={() => setActiveMetric(option.key)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
              activeMetric === option.key
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            }`}>
            {option.label}
          </button>
        ))}
      </div>

      <ChartContainer config={chartConfig} className="aspect-16/7 w-full">
        <LineChart
          data={chartData}
          margin={{ top: 8, right: 12, bottom: 0, left: -12 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            fontSize={12}
          />
          <YAxis
            domain={[SCORING_CONFIG.minScore, SCORING_CONFIG.maxScore]}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            fontSize={12}
          />
          <ChartTooltip
            content={
              <ChartTooltipContent
                percentValue={activeMetric !== 'overallScore'}
              />
            }
          />
          <Line
            type="monotone"
            dataKey={activeMetric}
            stroke={`var(--color-${activeMetric})`}
            strokeWidth={2.5}
            dot={{ r: 4, fill: `var(--color-${activeMetric})` }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ChartContainer>
    </div>
  );
};
