'use client';

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts';
import type { SpeechSkillsChartItem } from '@/entities/speech-analysis';
import { EmptyData } from '@/shared/ui/empty-data';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/shared/ui/kit';

type SkillsRadarChartProps = {
  skills: SpeechSkillsChartItem[];
};

const chartConfig: ChartConfig = {
  value: {
    label: 'Уровень',
    color: 'oklch(0.65 0.2 265)',
  },
};

export const SkillsRadarChart = ({ skills }: SkillsRadarChartProps) => {
  if (skills.length === 0) {
    return <EmptyData />;
  }

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square max-h-[320px] w-full">
      <RadarChart data={skills}>
        <PolarGrid gridType="polygon" stroke="oklch(0.85 0.02 260 / 0.5)" />
        <PolarAngleAxis
          dataKey="label"
          tick={{ fontSize: 12, fill: 'oklch(0.55 0.02 260)' }}
        />
        <PolarRadiusAxis
          angle={30}
          domain={[0, 100]}
          tick={{ fontSize: 10 }}
          axisLine={false}
        />
        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        <Radar
          name="Уровень"
          dataKey="value"
          stroke="var(--color-value)"
          fill="var(--color-value)"
          fillOpacity={0.25}
          strokeWidth={2}
          dot={{ r: 4, fill: 'var(--color-value)' }}
        />
      </RadarChart>
    </ChartContainer>
  );
};
