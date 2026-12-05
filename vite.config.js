import { defineConfig } from 'vite';
import { createSqliteApi } from './server/sqlite-api.js';

function attachSqliteApi(server){
  const api=createSqliteApi();
  server.middlewares.use(api.middleware);
  server.httpServer?.once('close',api.close);
  server.config.logger.info('Local SQLite database and API ready');
}

function sqliteApiPlugin(){
  return {
    name:'ensight-sqlite-api',
    configureServer:attachSqliteApi,
    configurePreviewServer:attachSqliteApi
  };
}

export default defineConfig({plugins:[sqliteApiPlugin()]});
