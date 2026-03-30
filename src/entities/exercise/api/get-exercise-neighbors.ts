import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import {
  getExerciseDir,
  getExercisesFileNames,
  getExerciseSlugByFilename,
} from '../lib';

export type ExerciseNeighbor = {
  slug: string;
  title: string;
} | null;

export const getExerciseNeighbors = async (currentSlug: string) => {
  const sortedFiles = getExercisesFileNames();
  const currentIndex = sortedFiles.findIndex(
    (file) => getExerciseSlugByFilename(file) === currentSlug
  );

  if (currentIndex === -1) return { prev: null, next: null };

  const getNeighborData = (index: number): ExerciseNeighbor => {
    if (index < 0 || index >= sortedFiles.length) {
      return null;
    }

    const contentDir = getExerciseDir();

    const fileName = sortedFiles[index];
    const slug = getExerciseSlugByFilename(fileName);
    const fileContent = fs.readFileSync(
      path.join(contentDir, fileName),
      'utf8'
    );

    const { data } = matter(fileContent);

    return { slug, title: data.shortTitle || 'Без названия' };
  };

  return {
    prev: getNeighborData(currentIndex - 1),
    next: getNeighborData(currentIndex + 1),
  };
};
