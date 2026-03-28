import type { LucideIcon } from 'lucide-react';
import { EarOff, TrendingDown, Wallet } from 'lucide-react';

type ProblemCard = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const PROBLEM_CARDS: ProblemCard[] = [
  {
    icon: EarOff,
    title: 'Незамеченные ошибки',
    description:
      'Ты не слышишь свои слова-паразиты и монотонность со стороны. ИИ объективно покажет слабые места, которые трудно заметить самому.',
  },
  {
    icon: TrendingDown,
    title: 'Барьер в карьере',
    description:
      '56% ИТ-специалистов видят в нехватке soft skills препятствие для роста. Уверенная речь напрямую влияет на твой доход и должность.',
  },
  {
    icon: Wallet,
    title: 'Дорогие тренеры',
    description:
      'Занятия с логопедом или коучем стоят дорого и требуют времени. Наш сервис доступен 24/7 и даёт персонализированные рекомендации мгновенно.',
  },
];
