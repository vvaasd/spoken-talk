export const ROUTER_PATHS = {
  HOME: '/',
  LOGIN: 'login',
  REGISTER: 'register',
  PROFILE: 'profile',
  ANALYSIS: 'analysis',
  EXERCISES: 'exercises',
} as const;

export const PRIVATE_ROUTER_PATHS = [ROUTER_PATHS.PROFILE] as const;

export const NAV_LINKS = [
  { label: 'О нас', href: ROUTER_PATHS.HOME },
  { label: 'Анализ речи', href: ROUTER_PATHS.HOME + ROUTER_PATHS.ANALYSIS },
  { label: 'Упражнения', href: ROUTER_PATHS.HOME + ROUTER_PATHS.EXERCISES },
] as const;
