'use client';

import { ChevronDown } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import Image from 'next/image';
import { useState } from 'react';
import { useRef } from 'react';
import { HOW_IT_WORKS_STEPS } from './how-it-works-section.const';

export const HowItWorksSection = () => {
  const [step, setStep] = useState(0);
  const containerRef = useRef(null);

  const steps = HOW_IT_WORKS_STEPS;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const stepPercentage = 1 / steps.length;
    const currentIndex = Math.min(
      Math.floor(latest / stepPercentage),
      steps.length - 1
    );
    setStep(currentIndex);
  });

  const current = steps[step];

  return (
    <section id="how-it-works">
      <div ref={containerRef} className="h-[400vh]">
        <div className="sticky top-[calc(5rem+1px)] container flex h-[calc(100vh-4rem-1px)] w-full flex-col items-center justify-between gap-12 overflow-hidden py-8">
          <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
            Путь к идеальной речи{' '}
            <span className="text-muted-foreground">за 4 шага</span>
          </h2>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-12">
              <div className="flex max-w-xs flex-col gap-4">
                <h3 className="text-center text-2xl font-bold tracking-tight">
                  {current.title}
                </h3>
                <p className="text-muted-foreground text-center">
                  {current.description}
                </p>
              </div>

              <Image
                {...current.image}
                alt={current.title}
                className="rounded-xl object-contain shadow-sm"
              />
            </motion.div>
          </AnimatePresence>
          <ChevronDown className="text-muted-foreground size-10 animate-bounce" />
        </div>
      </div>
    </section>
  );
};
