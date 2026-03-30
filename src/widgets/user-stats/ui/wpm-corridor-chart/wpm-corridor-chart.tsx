'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceArea,
} from 'recharts';
import type { SpeechAnalysisListItem } from '@/entities/speech-analysis';
import { SCORING_CONFIG } from '@/entities/speech-analysis';
import { EmptyData } from '@/shared/ui/empty-data';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/shared/ui/kit';

type WpmCorridorChartProps = {
  history: SpeechAnalysisListItem[];
};

const chartConfig: ChartConfig = {
  wpm: {
    label: 'Темп речи (WPM)',
    color: 'oklch(0.65 0.2 265)',
  },
};

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'short',
  }).format(new Date(date));
};

export const WpmCorridorChart = ({ history }: WpmCorridorChartProps) => {
  const chartData = history.map((item) => ({
    date: formatDate(item.createdAt),
    wpm: item.wpm,
  }));

  const wpmValues = history.map((item) => item.wpm);
  const maxWpm = Math.max(...wpmValues, SCORING_CONFIG.wpm.idealMax + 20);
  const minWpm = Math.max(
    0,
    Math.min(...wpmValues, SCORING_CONFIG.wpm.idealMin) - 20
  );

  if (chartData.length === 0) {
    return <EmptyData />;
  }

  return (
    <ChartContainer config={chartConfig} className="aspect-16/7 w-full">
      <LineChart
        data={chartData}
        margin={{ top: 8, right: 12, bottom: 0, left: -12 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />

        <ReferenceArea
          y1={SCORING_CONFIG.wpm.idealMin}
          y2={SCORING_CONFIG.wpm.idealMax}
          fill="oklch(0.80 0.15 145 / 0.15)"
          stroke="oklch(0.65 0.2 145 / 0.3)"
          strokeDasharray="4 4"
          label={{
            value: `Идеальный коридор (${SCORING_CONFIG.wpm.idealMin}–${SCORING_CONFIG.wpm.idealMax})`,
            position: 'insideTopRight',
            fontSize: 11,
            fill: 'oklch(0.55 0.15 145)',
          }}
        />

        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          fontSize={12}
        />
        <YAxis
          domain={[minWpm, maxWpm]}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          fontSize={12}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Line
          type="monotone"
          dataKey="wpm"
          stroke="var(--color-wpm)"
          strokeWidth={2.5}
          dot={{ r: 4, fill: 'var(--color-wpm)' }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ChartContainer>
  );
};
