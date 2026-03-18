export const USER_QUERY_KEYS = {
  all: ['user'] as const,
  session: () => [...USER_QUERY_KEYS.all, 'session'] as const,
};
