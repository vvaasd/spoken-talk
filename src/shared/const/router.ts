export const ROUTER_PATHS = {
  HOME: '/',
  LOGIN: 'login',
  REGISTER: 'register',
  PROFILE: 'profile',
} as const;

export const PRIVATE_ROUTER_PATHS = [ROUTER_PATHS.PROFILE] as const;
