import { defineConfig, loadEnv } from 'vite';
import { createPostgresApi } from './server/postgres-api.js';

async function attachPostgresApi(server){
  try{
    const api=await createPostgresApi();
    server.middlewares.use(api.middleware);
    server.httpServer?.once('close',api.close);
    server.config.logger.info('PostgreSQL database and API ready');
  }catch(error){
    server.config.logger.error(`ENSight PostgreSQL API unavailable: ${error.message}`);
    server.middlewares.use((request,response,next)=>{
      if(!new URL(request.url||'/', 'http://localhost').pathname.startsWith('/api/')){next();return}
      response.statusCode=503;
      response.setHeader('Content-Type','application/json; charset=utf-8');
      response.setHeader('Cache-Control','no-store');
      response.end(JSON.stringify({error:'PostgreSQL is unavailable. Check DATABASE_URL and the database connection, then restart the app.'}));
    });
  }
}

function postgresApiPlugin(){
  return {
    name:'ensight-postgres-api',
    configureServer:attachPostgresApi,
    configurePreviewServer:attachPostgresApi
  };
}

export default defineConfig(({mode})=>{
  for(const [key,value] of Object.entries(loadEnv(mode,process.cwd(),''))){
    if(process.env[key]===undefined)process.env[key]=value;
  }
  return {plugins:[postgresApiPlugin()]};
});
