'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import React from 'react';
import { Button } from '../kit';
import type { ThemeSwitcherProps } from './theme-switcher.types';

export const ThemeSwitcher = ({
  speed = 0.5,
  blur = 0,
}: ThemeSwitcherProps) => {
  const { setTheme } = useTheme();

  const onToggle = () =>
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const [isTransitioning, setIsTransitioning] = React.useState(false);

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isTransitioning) return;

    if (!document.startViewTransition) {
      onToggle?.();
      return;
    }

    setIsTransitioning(true);

    const x = e.clientX;
    const y = e.clientY;

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;

    root.style.setProperty('--transition-speed', `${speed}s`);
    root.style.setProperty('--click-x', `${x}px`);
    root.style.setProperty('--click-y', `${y}px`);
    root.style.setProperty('--click-r', `${endRadius}px`);
    root.classList.add('theme-circle');

    const transition = document.startViewTransition(() => {
      onToggle?.();
    });

    try {
      await transition.finished;
    } catch (error) {
      console.warn('Theme transition interrupted:', error);
    } finally {
      root.classList.remove('theme-circle');
      setIsTransitioning(false);
    }
  };

  return (
    <Button
      onClick={handleClick}
      variant="ghost"
      size="icon"
      aria-label="Переключить тему"
      style={{ pointerEvents: isTransitioning ? 'none' : 'auto' }}>
      <Sun className="h-[1.2rem] w-[1.2rem] dark:opacity-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] not-dark:opacity-0" />
    </Button>
  );
};
