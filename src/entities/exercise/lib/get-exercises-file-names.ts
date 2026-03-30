import fs from 'fs';
import { getExerciseDir } from './get-exercise-dir';

export const getExercisesFileNames = () => {
  const contentDir = getExerciseDir();
  return fs
    .readdirSync(contentDir)
    .filter((file) => file.endsWith('.mdx'))
    .sort();
};
