'use client';

import * as React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
  ReferenceArea,
  Area,
  AreaChart,
} from 'recharts';
import { cn } from '@/shared/lib/utils';
import {
  type CarouselApi,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/shared/ui/kit';

// --- Mock data: parasite % dropping week by week ---
const cleanlinessData = [
  { week: 'Нед 1', parasitePercent: 18 },
  { week: 'Нед 2', parasitePercent: 14 },
  { week: 'Нед 3', parasitePercent: 11 },
  { week: 'Нед 4', parasitePercent: 8 },
  { week: 'Нед 5', parasitePercent: 5 },
  { week: 'Нед 6', parasitePercent: 3 },
  { week: 'Нед 7', parasitePercent: 2 },
  { week: 'Нед 8', parasitePercent: 1 },
];

const cleanlinessConfig: ChartConfig = {
  parasitePercent: {
    label: 'Слова-паразиты ',
    color: 'oklch(0.65 0.2 15)',
  },
};

// --- Mock data: WPM converging to ideal corridor ---
const wpmData = [
  { week: 'Нед 1', wpm: 165 },
  { week: 'Нед 2', wpm: 155 },
  { week: 'Нед 3', wpm: 148 },
  { week: 'Нед 4', wpm: 138 },
  { week: 'Нед 5', wpm: 132 },
  { week: 'Нед 6', wpm: 128 },
  { week: 'Нед 7', wpm: 125 },
  { week: 'Нед 8', wpm: 122 },
];

const wpmConfig: ChartConfig = {
  wpm: {
    label: 'Темп (WPM)',
    color: 'oklch(0.65 0.2 265)',
  },
};

// --- Mock data: overall score growing ---
const scoreData = [
  { month: 'Янв', score: 42 },
  { month: 'Фев', score: 55 },
  { month: 'Мар', score: 63 },
  { month: 'Апр', score: 71 },
  { month: 'Май', score: 78 },
  { month: 'Июн', score: 88 },
];

const scoreConfig: ChartConfig = {
  score: {
    label: 'Общий балл',
    color: 'oklch(0.7 0.18 160)',
  },
};

type Slide = {
  title: string;
  subtitle: string;
  chart: React.ReactNode;
};

const slides: Slide[] = [
  {
    title: 'Стабильность темпа',
    subtitle: 'Твой темп стал комфортным для слушателей.',
    chart: (
      <ChartContainer config={wpmConfig} className="aspect-video w-full">
        <LineChart
          data={wpmData}
          margin={{ top: 8, right: 12, bottom: 0, left: -12 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <ReferenceArea
            y1={120}
            y2={140}
            fill="oklch(0.80 0.15 145 / 0.15)"
            stroke="oklch(0.65 0.2 145 / 0.3)"
            strokeDasharray="4 4"
            label={{
              value: 'Идеальный коридор (120–140)',
              position: 'insideTopRight',
              fontSize: 11,
              fill: 'oklch(0.55 0.15 145)',
            }}
          />
          <XAxis
            dataKey="week"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            fontSize={12}
          />
          <YAxis
            domain={[100, 180]}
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
          />
        </LineChart>
      </ChartContainer>
    ),
  },
  {
    title: 'Динамика чистоты речи',
    subtitle: 'Меньше «эээ» и «как бы» с каждой тренировкой.',
    chart: (
      <ChartContainer
        config={cleanlinessConfig}
        className="aspect-video w-full">
        <AreaChart
          data={cleanlinessData}
          margin={{ top: 8, right: 12, bottom: 0, left: -12 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="week"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            fontSize={12}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            fontSize={12}
            unit="%"
          />
          <ChartTooltip content={<ChartTooltipContent percentValue />} />
          <defs>
            <linearGradient id="fillParasite" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="var(--color-parasitePercent)"
                stopOpacity={0.3}
              />
              <stop
                offset="95%"
                stopColor="var(--color-parasitePercent)"
                stopOpacity={0.02}
              />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="parasitePercent"
            stroke="var(--color-parasitePercent)"
            fill="url(#fillParasite)"
            strokeWidth={2.5}
            dot={{ r: 4, fill: 'var(--color-parasitePercent)' }}
          />
        </AreaChart>
      </ChartContainer>
    ),
  },
  {
    title: 'Общий балл выступления',
    subtitle: 'Прогресс очевиден — ты готов к важным презентациям.',
    chart: (
      <ChartContainer config={scoreConfig} className="aspect-video w-full">
        <BarChart
          data={scoreData}
          margin={{ top: 8, right: 12, bottom: 0, left: -12 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            fontSize={12}
          />
          <YAxis
            domain={[0, 100]}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            fontSize={12}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar
            dataKey="score"
            fill="var(--color-score)"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ChartContainer>
    ),
  },
];

export const ProgressSection = () => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="py-20">
      <div className="container px-4">
        <h2 className="mx-auto mb-12 max-w-3xl text-center text-3xl font-bold tracking-tight md:text-4xl">
          Отслеживай <span className="text-muted-foreground">свой рост</span>
        </h2>

        <div className="mx-auto max-w-3xl">
          <Carousel className="w-full" opts={{ loop: true }} setApi={setApi}>
            <div className="mask-x-from-90%">
              <CarouselContent>
                {slides.map((slide, index) => (
                  <CarouselItem
                    key={slide.title}
                    className={cn('px-10 transition-opacity duration-300', {
                      'opacity-30': index !== current,
                    })}>
                    <Card>
                      <CardHeader>
                        <CardTitle>{slide.title}</CardTitle>
                        <CardDescription>{slide.subtitle}</CardDescription>
                      </CardHeader>
                      <CardContent>{slide.chart}</CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </div>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>

          {/* Dot indicators */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={cn(
                  'h-2 rounded-full transition-all duration-200',
                  index === current
                    ? 'bg-primary w-6'
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50 w-2'
                )}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
