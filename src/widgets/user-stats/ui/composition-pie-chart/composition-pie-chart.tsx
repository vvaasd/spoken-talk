'use client';

import { Pie, PieChart, Cell } from 'recharts';
import type { SpeechCompositionChartItem } from '@/entities/speech-analysis';
import { EmptyData } from '@/shared/ui/empty-data';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/shared/ui/kit';

type CompositionPieChartProps = {
  composition: SpeechCompositionChartItem[];
};

const chartConfig: ChartConfig = {
  clear: {
    label: 'Чистая речь',
    color: 'oklch(0.7 0.18 160)',
  },
  filler: {
    label: 'Слова-паразиты',
    color: 'oklch(0.65 0.22 15)',
  },
  pauses: {
    label: 'Длинные паузы',
    color: 'oklch(0.8 0.16 85)',
  },
  badInt: {
    label: 'Неподходящая интонация',
    color: 'oklch(0.75 0.17 55)',
  },
};

const CONFIG_KEYS = ['clear', 'filler', 'pauses', 'badInt'] as const;

export const CompositionPieChart = ({
  composition,
}: CompositionPieChartProps) => {
  const dataWithKeys = composition.map((item, idx) => ({
    ...item,
    configKey: CONFIG_KEYS[idx] ?? 'clear',
  }));

  if (dataWithKeys.length === 0) {
    return <EmptyData />;
  }
  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square max-h-[320px] w-full">
      <PieChart>
        <ChartTooltip content={<ChartTooltipContent nameKey="label" />} />
        <ChartLegend content={<ChartLegendContent nameKey="configKey" />} />
        <Pie
          data={dataWithKeys}
          dataKey="value"
          nameKey="label"
          cx="50%"
          cy="50%"
          innerRadius="55%"
          outerRadius="80%"
          paddingAngle={2}
          strokeWidth={2}
          stroke="var(--background)">
          {dataWithKeys.map((entry) => (
            <Cell key={entry.configKey} fill={entry.fill} />
          ))}
        </Pie>
      </PieChart>
    </ChartContainer>
  );
};
