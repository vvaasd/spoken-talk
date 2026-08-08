import type { Hh_mm_ss_SSSS } from '../../types';

export const getSecondsByTimestamp = (timestamp: Hh_mm_ss_SSSS): number => {
  const arr = timestamp.split(':');

  const fromHours = parseInt(arr[0]) * 60 * 60;
  const fromMinutes = parseInt(arr[1]) * 60;
  const seconds = parseInt(arr[2]);
  const fromMiliseconds = parseInt(arr[3]) / 10000;

  return fromHours + fromMinutes + seconds + fromMiliseconds;
};
