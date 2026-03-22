'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '../kit';

export const ThemeSwitcher = () => {
  const { setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      aria-label="Переключить тему">
      <Sun className="h-[1.2rem] w-[1.2rem] dark:opacity-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] not-dark:opacity-0" />
    </Button>
  );
};
