export const getExerciseSlugByFilename = (filename: string) =>
  filename.replace(/\.mdx?$/, '');
