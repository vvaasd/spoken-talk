import { create } from 'zustand';
import { useShallowPick } from '@/shared/lib/utils';
import type { User } from '../types';

export type UserState = {
  user: User | null;
  isAuth: boolean;
  setUser: (user: User | null) => void;
};

export const baseUserStore = create<UserState>((set) => ({
  user: null,
  isAuth: false,
  setUser: (user) => set({ user: user, isAuth: Boolean(user) }),
}));

export const useUserStore = <K extends keyof UserState>(...keys: K[]) =>
  baseUserStore(useShallowPick<UserState, K>(...keys));
