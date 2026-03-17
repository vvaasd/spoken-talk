import { create } from 'zustand';
import type { User } from '../types';

export type UserState = {
  user: User | null;
  isAuth: boolean;
  setUser: (user: User | null) => void;
};

export const useUserStore = create<UserState>((set) => ({
  user: null,
  isAuth: false,
  setUser: (user) => set({ user: user, isAuth: Boolean(user) }),
}));
