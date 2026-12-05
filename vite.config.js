import { defineConfig } from 'vite';
import { createSqliteApi } from './server/sqlite-api.js';

function sqliteApiPlugin(){
  return {
    name:'ensight-sqlite-api',
    configureServer(server){
      const api=createSqliteApi();
      server.middlewares.use(api.middleware);
      server.httpServer?.once('close',api.close);
    },
    configurePreviewServer(server){
      const api=createSqliteApi();
      server.middlewares.use(api.middleware);
      server.httpServer?.once('close',api.close);
    }
  };
}

export default defineConfig({plugins:[sqliteApiPlugin()]});
