import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';
import { importSqliteDatabase } from '../server/postgres-api.js';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
for (const [key, value] of Object.entries(loadEnv('development', projectRoot, ''))) {
  if (process.env[key] === undefined) process.env[key] = value;
}
const sourcePath = path.resolve(
  process.env.ENSIGHT_SQLITE_IMPORT_PATH || process.argv[2] || path.join(projectRoot, 'data/ensight.sqlite'),
);

try {
  const counts = await importSqliteDatabase(sourcePath);
  console.log(`Imported ${counts.categories} categories, ${counts.guides} guides, and ${counts.requests} requests from SQLite.`);
} catch (error) {
  console.error(`[ENSight data import] ${error.message}`);
  process.exitCode = 1;
}
