import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { env } from '../config/env.js';

const queryClient = postgres(env.databaseUrl, { max: 10 });

export const db = drizzle(queryClient);
export type Database = typeof db;
