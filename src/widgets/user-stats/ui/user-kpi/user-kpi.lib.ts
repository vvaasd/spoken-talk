export const formatDuration = (seconds: number | null) => {
  if (!seconds) return '0 мин.';
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours > 0) {
    return `${hours} ч. ${remainingMinutes} мин.`;
  }
  return `${minutes} мин.`;
};
