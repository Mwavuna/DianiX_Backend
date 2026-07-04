import type { Config } from 'drizzle-kit';
import { env } from './src/config/env.js';

export default {
  schema: './src/schema/*.ts',
  out: './src/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: env.databaseUrl,
  },
} satisfies Config;
