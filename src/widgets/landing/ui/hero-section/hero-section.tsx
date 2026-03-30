'use client';

import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { ROUTER_PATHS } from '@/shared/const';
import { Badge, Button, HoverArrowButton, LiveWaveform } from '@/shared/ui/kit';

export const HeroSection = () => {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem-1px)] flex-col items-center justify-center overflow-hidden">
      {/* Content */}
      <div className="container mb-12 flex flex-col items-center gap-8 px-4 text-center">
        {/* Badge */}
        <Badge
          variant="outline"
          className="border-foreground/30 text-foreground/80 px-4 py-3 text-sm shadow-[0_0_12px_var(--tw-shadow-color)]">
          ✦ Твой личный ИИ-ментор
        </Badge>

        {/* H1 */}
        <h1 className="text-4xl leading-tight font-bold tracking-tight md:text-5xl lg:text-6xl">
          Говори&nbsp;уверенно.{' '}
          <div className="text-muted-foreground">
            Без&nbsp;запинок и&nbsp;слов-паразитов.
          </div>
        </h1>

        {/* Lead paragraph */}
        <p className="text-muted-foreground max-w-2xl text-lg md:text-xl">
          Загрузи аудио — ИИ найдёт ошибки, оценит интонацию и составит
          персональный план тренировок для идеальной речи.
        </p>

        {/* CTA buttons */}
        <div className="justify-иуецуу items-between flex flex-col gap-4">
          <Link href={ROUTER_PATHS.ANALYSIS}>
            <HoverArrowButton
              text="Начать анализ"
              className="h-11 px-8 text-base"
            />
          </Link>
          <Button variant="link" size="lg" asChild>
            <a href="#how-it-works" className="gap-1 text-base">
              Как это работает
              <ChevronDown className="size-4" />
            </a>
          </Button>
        </div>
      </div>

      {/* Waveform — full width at bottom */}
      <div className="absolute right-0 bottom-0 left-0">
        <LiveWaveform
          processing
          mode="static"
          height={64}
          barWidth={3}
          barGap={2}
          barRadius={2}
          sensitivity={1.2}
          fadeEdges
          fadeWidth={48}
          className="text-foreground/40"
        />
      </div>
    </section>
  );
};
