import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { cache } from 'react';
import { getExerciseDir } from '../lib';

export const getExerciseBySlug = cache(async (slug: string) => {
  const contentDir = getExerciseDir();
  const filePath = path.join(contentDir, `${slug}.mdx`);

  try {
    const fileContent = fs.readFileSync(filePath, 'utf8');

    const { data, content } = matter(fileContent);

    return {
      meta: {
        title: (data.title as string) || 'Упражнение без названия',
        description: (data.description as string) || '',
      },
      content,
    };
  } catch {
    return null;
  }
});
