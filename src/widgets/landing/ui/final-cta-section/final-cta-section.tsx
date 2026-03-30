'use client';

import Link from 'next/link';
import { ROUTER_PATHS } from '@/shared/const';
import { HoverArrowButton } from '@/shared/ui/kit';

export const FinalCtaSection = () => {
  return (
    <section className="py-20">
      <div className="container px-4">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-2xl px-8 pb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Готов зазвучать по-новому?
          </h2>
          <p className="text-muted-foreground max-w-lg text-lg">
            Зарегистрируйся сейчас, проанализируй своё первое выступление
          </p>
          <Link href={ROUTER_PATHS.ANALYSIS}>
            <HoverArrowButton
              text="Начать анализ бесплатно"
              className="h-12 px-8 text-base"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};
