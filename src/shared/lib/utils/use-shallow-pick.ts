import { useShallow } from 'zustand/react/shallow';

export const useShallowPick = <T extends object, K extends keyof T>(
  ...keys: K[]
) => {
  return useShallow((state: T) => {
    const result = {} as Pick<T, K>;
    keys.forEach((key) => {
      result[key] = state[key];
    });
    return result;
  });
};
