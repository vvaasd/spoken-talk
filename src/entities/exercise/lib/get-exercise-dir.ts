import path from 'path';

export const getExerciseDir = () =>
  path.join(process.cwd(), 'content', 'exercises');
