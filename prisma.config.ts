import { defineConfig, env } from 'prisma/config';

if (process.env.NODE_ENV !== 'production') {
  try {
    await import('dotenv/config');
  } catch {}
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
});
