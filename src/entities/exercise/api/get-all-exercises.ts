import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { cache } from 'react';
import {
  getExerciseDir,
  getExercisesFileNames,
  getExerciseSlugByFilename,
} from '../lib';
import type { Exercise } from '../types';

export const getAllExercises = cache(async (): Promise<Exercise[]> => {
  const contentDir = getExerciseDir();

  if (!fs.existsSync(contentDir)) return [];

  const files = getExercisesFileNames();

  const exercises = files.map((fileName) => {
    const slug = getExerciseSlugByFilename(fileName);
    const filePath = path.join(contentDir, fileName);
    const fileContent = fs.readFileSync(filePath, 'utf8');

    const { data } = matter(fileContent);

    return {
      slug,
      title: data.title || 'Без названия',
      description: data.description || 'Без описания',
      tags: data.tags || [],
      coverImage: data.coverImage || '',
      durationMin: data.durationMin || 12,
    };
  });

  return exercises;
});
