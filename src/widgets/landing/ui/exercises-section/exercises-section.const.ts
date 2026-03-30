type ExerciseCard = {
  emoji: string;
  title: string;
  description: string;
};

export const EXERCISE_CARDS: ExerciseCard[] = [
  {
    emoji: '🗣️',
    title: 'Дикция и Артикуляция',
    description:
      'Набор техник для разогрева речевого аппарата. Сделай речь чёткой и понятной.',
  },
  {
    emoji: '⏱️',
    title: 'Контроль темпа',
    description:
      'Упражнения на управление скоростью речи. Учимся говорить не слишком быстро и не слишком медленно.',
  },
  {
    emoji: '🎭',
    title: 'Интонационная гибкость',
    description:
      'Практики для избавления от монотонности. Добавь эмоций и убедительности в свой голос.',
  },
];
