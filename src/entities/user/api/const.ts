export const USER_QUERY_KEYS = {
  all: ['user'] as const,
  session: () => [...USER_QUERY_KEYS.all, 'session'] as const,
  profile: () => [...USER_QUERY_KEYS.all, 'profile'] as const,
};

export const USER_STALE_TIME = {
  ME: Infinity,
};
