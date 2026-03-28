type StepItem = {
  title: string;
  description: string;
  image: { src: string; height: number; width: number };
};

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    title: '1. Загрузка',
    description:
      'Запиши аудио прямо в браузере или загрузи готовый файл выступления.',
    image: { src: '/images/steps/step-1.png', height: 400, width: 574 },
  },
  {
    title: '2. ИИ-Анализ',
    description:
      'Наш алгоритм обрабатывает запись, выявляя слова-паразиты, паузы и оценивая эмоциональную окраску.',
    image: { src: '/images/steps/step-2.png', height: 400, width: 591 },
  },
  {
    title: '3. Отчёт',
    description:
      'Получи детальный разбор с тайм-кодами ошибок и объективной оценкой дикции и темпа.',
    image: { src: '/images/steps/step-3.png', height: 400, width: 547 },
  },
  {
    title: '4. Улучшение',
    description:
      'Выполняй рекомендованные упражнения, чтобы точечно проработать выявленные проблемы.',
    image: { src: '/images/steps/step-4.png', height: 400, width: 536 },
  },
];
