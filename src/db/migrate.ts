import { drizzle } from 'drizzle-orm/postgres-js';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import postgres from 'postgres';
import { env } from '../config/env.js';

const migrationClient = postgres(env.databaseUrl, { max: 1 });
const db = drizzle(migrationClient);

async function main() {
  await migrate(db, { migrationsFolder: 'src/migrations' });
  console.log('Migrations completed');
  await migrationClient.end();
}

main().catch((error) => {
  console.error('Migration failed', error);
  process.exit(1);
});
