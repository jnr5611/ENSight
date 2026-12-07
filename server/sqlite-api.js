import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const defaultDatabasePath=fileURLToPath(new URL('../data/ensight.sqlite',import.meta.url));
const databasePath=process.env.ENSIGHT_DB_PATH||defaultDatabasePath;

function httpError(status,message){const error=new Error(message);error.statusCode=status;return error}
function parseJSON(value,fallback){try{return JSON.parse(value)}catch{return fallback}}
function jsonResponse(response,status,payload){
  response.statusCode=status;
  response.setHeader('Content-Type','application/json; charset=utf-8');
  response.end(JSON.stringify(payload));
}
function readRequestBody(request){
  return new Promise((resolve,reject)=>{
    const chunks=[];let size=0;
    request.on('data',chunk=>{
      size+=chunk.length;
      if(size>4*1024*1024){reject(httpError(413,'Request body is too large'));request.destroy();return}
      chunks.push(chunk);
    });
    request.on('end',()=>{
      try{resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')||'{}'))}
      catch{reject(httpError(400,'Request body must be valid JSON'))}
    });
    request.on('error',reject);
  });
}
function localRequest(request){
  const address=request.socket.remoteAddress||'';
  return ['127.0.0.1','::1','::ffff:127.0.0.1'].includes(address);
}
function text(value,name,{required=false,max=2000}={}){
  const result=String(value??'').trim();
  if(required&&!result)throw httpError(400,`${name} is required`);
  if(result.length>max)throw httpError(400,`${name} is too long`);
  return result;
}
function arrayOfText(value,name,{maxItems=1000,maxLength=2000}={}){
  if(value===undefined)return [];
  if(!Array.isArray(value))throw httpError(400,`${name} must be a list`);
  return value.slice(0,maxItems).map(item=>text(item,name,{max:maxLength})).filter(Boolean);
}
function createDatabase(){
  mkdirSync(path.dirname(databasePath),{recursive:true});
  const db=new DatabaseSync(databasePath);
  db.exec('PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;');
  db.exec(`
    CREATE TABLE IF NOT EXISTS categories(
      name TEXT PRIMARY KEY,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS guides(
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL REFERENCES categories(name),
      topic TEXT NOT NULL DEFAULT '',
      summary TEXT NOT NULL DEFAULT '',
      steps_json TEXT NOT NULL DEFAULT '[]',
      keywords_json TEXT NOT NULL DEFAULT '[]',
      video_id TEXT NOT NULL DEFAULT '',
      video_title TEXT NOT NULL DEFAULT '',
      video_source TEXT NOT NULL DEFAULT '',
      video_duration TEXT NOT NULL DEFAULT '',
      time TEXT NOT NULL DEFAULT '3 min',
      views INTEGER NOT NULL DEFAULT 0,
      updated TEXT NOT NULL DEFAULT '',
      archived INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS guide_usage(
      guide_id TEXT PRIMARY KEY REFERENCES guides(id) ON DELETE CASCADE,
      opens INTEGER NOT NULL DEFAULT 0 CHECK(opens>=0),
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS guide_feedback(
      guide_id TEXT PRIMARY KEY REFERENCES guides(id) ON DELETE CASCADE,
      rating TEXT NOT NULL CHECK(rating IN ('yes','partly','no')),
      reason TEXT NOT NULL DEFAULT '',
      comment TEXT NOT NULL DEFAULT '',
      submitted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS requests(
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL DEFAULT 'support',
      title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      steps_json TEXT NOT NULL DEFAULT '[]',
      video_id TEXT NOT NULL DEFAULT '',
      video_title TEXT NOT NULL DEFAULT '',
      video_source TEXT NOT NULL DEFAULT '',
      video_duration TEXT NOT NULL DEFAULT '',
      submitted_by TEXT NOT NULL DEFAULT '',
      email TEXT NOT NULL DEFAULT '',
      priority TEXT NOT NULL DEFAULT 'Normal',
      status TEXT NOT NULL DEFAULT 'New',
      assignee TEXT NOT NULL DEFAULT 'Unassigned',
      updated TEXT NOT NULL DEFAULT '',
      unread INTEGER NOT NULL DEFAULT 1,
      published_guide_id TEXT NOT NULL DEFAULT '',
      archived INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS app_metadata(
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);
  const requestColumns=new Set(db.prepare('PRAGMA table_info(requests)').all().map(column=>column.name));
  for(const [name,definition] of Object.entries({video_id:"TEXT NOT NULL DEFAULT ''",video_title:"TEXT NOT NULL DEFAULT ''",video_source:"TEXT NOT NULL DEFAULT ''",video_duration:"TEXT NOT NULL DEFAULT ''",unread:"INTEGER NOT NULL DEFAULT 1",published_guide_id:"TEXT NOT NULL DEFAULT ''",archived:"INTEGER NOT NULL DEFAULT 0"})){
    if(!requestColumns.has(name))db.exec(`ALTER TABLE requests ADD COLUMN ${name} ${definition}`);
  }
  const unlinkedApproved=db.prepare(`SELECT id,title,category,description,steps_json,video_id,video_title,video_source,video_duration
    FROM requests WHERE type='knowledge-suggestion' AND status='Approved' AND published_guide_id=''`).all();
  const findMatchingGuide=db.prepare(`SELECT id FROM guides
    WHERE title=? AND category=? AND summary=? AND steps_json=? AND video_id=? AND video_title=? AND video_source=? AND video_duration=?`);
  const linkPublishedGuide=db.prepare('UPDATE requests SET published_guide_id=? WHERE id=?');
  for(const suggestion of unlinkedApproved){
    const matches=findMatchingGuide.all(suggestion.title,suggestion.category,suggestion.description,suggestion.steps_json,suggestion.video_id,suggestion.video_title,suggestion.video_source,suggestion.video_duration);
    if(matches.length===1)linkPublishedGuide.run(matches[0].id,suggestion.id);
  }
  return db;
}
function ensureCategory(db,value){
  const name=text(value,'Category',{required:true,max:40});
  db.prepare('INSERT OR IGNORE INTO categories(name) VALUES(?)').run(name);
  return name;
}
function upsertGuide(db,value){
  if(!value||typeof value!=='object'||Array.isArray(value))throw httpError(400,'Guide must be an object');
  const id=text(value.id,'Guide ID',{required:true,max:100});
  const title=text(value.title,'Guide title',{required:true,max:240});
  const category=ensureCategory(db,value.category);
  const steps=arrayOfText(value.steps,'Guide steps',{maxItems:100,maxLength:4000});
  const keywords=Array.isArray(value.keywords)?arrayOfText(value.keywords,'Guide keywords',{maxItems:100,maxLength:100}):text(value.keywords||'','Guide keywords',{max:4000}).split(',').map(item=>item.trim()).filter(Boolean);
  const views=Math.max(0,Math.floor(Number(value.views)||0));
  db.prepare(`INSERT INTO guides(id,title,category,topic,summary,steps_json,keywords_json,video_id,video_title,video_source,video_duration,time,views,updated,archived)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    ON CONFLICT(id) DO UPDATE SET title=excluded.title,category=excluded.category,topic=excluded.topic,summary=excluded.summary,steps_json=excluded.steps_json,keywords_json=excluded.keywords_json,video_id=excluded.video_id,video_title=excluded.video_title,video_source=excluded.video_source,video_duration=excluded.video_duration,time=excluded.time,views=excluded.views,updated=excluded.updated,archived=excluded.archived`)
    .run(id,title,category,text(value.topic,'Guide topic',{max:200}),text(value.summary,'Guide summary',{max:2000}),JSON.stringify(steps),JSON.stringify(keywords),text(value.videoId,'Video ID',{max:40}),text(value.videoTitle,'Video title',{max:240}),text(value.videoSource,'Video source',{max:160}),text(value.videoDuration,'Video duration',{max:40}),text(value.time||'3 min','Read time',{max:40}),views,text(value.updated,'Updated label',{max:80}),value.archived?1:0);
}
function upsertRequest(db,value){
  if(!value||typeof value!=='object'||Array.isArray(value))throw httpError(400,'Request must be an object');
  const id=text(value.id,'Request ID',{required:true,max:100});
  const videoId=text(value.videoId,'Video ID',{max:11});
  if(videoId&&!/^[A-Za-z0-9_-]{11}$/.test(videoId))throw httpError(400,'Video ID is invalid');
  db.prepare(`INSERT INTO requests(id,type,title,category,description,steps_json,video_id,video_title,video_source,video_duration,submitted_by,email,priority,status,assignee,updated,unread,published_guide_id,archived)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    ON CONFLICT(id) DO UPDATE SET type=excluded.type,title=excluded.title,category=excluded.category,description=excluded.description,steps_json=excluded.steps_json,video_id=excluded.video_id,video_title=excluded.video_title,video_source=excluded.video_source,video_duration=excluded.video_duration,submitted_by=excluded.submitted_by,email=excluded.email,priority=excluded.priority,status=excluded.status,assignee=excluded.assignee,updated=excluded.updated,unread=excluded.unread,published_guide_id=excluded.published_guide_id,archived=excluded.archived`)
    .run(id,text(value.type||'support','Request type',{max:80}),text(value.title,'Request title',{required:true,max:240}),text(value.category,'Request category',{max:100}),text(value.description,'Request description',{max:4000}),JSON.stringify(arrayOfText(value.steps,'Request steps',{maxItems:100,maxLength:2000})),videoId,text(value.videoTitle,'Video title',{max:240}),text(value.videoSource,'Video source',{max:160}),text(value.videoDuration,'Video duration',{max:40}),text(value.submittedBy,'Submitter',{max:160}),text(value.email,'Email',{max:254}),text(value.priority||'Normal','Priority',{max:40}),text(value.status||'New','Status',{max:60}),text(value.assignee||'Unassigned','Assignee',{max:160}),text(value.updated,'Updated label',{max:80}),value.unread===undefined?1:value.unread?1:0,text(value.publishedGuideId||'','Published guide ID',{max:100}),value.archived?1:0);
}
function upsertFeedback(db,id,value){
  const guideId=text(id,'Guide ID',{required:true,max:100});
  const entry=typeof value==='string'?{rating:value}:value;
  if(!entry||typeof entry!=='object'||Array.isArray(entry))throw httpError(400,'Feedback must be an object');
  const rating=text(entry.rating,'Feedback rating',{required:true,max:20});
  if(!['yes','partly','no'].includes(rating))throw httpError(400,'Feedback rating is invalid');
  db.prepare(`INSERT INTO guide_feedback(guide_id,rating,reason,comment,submitted_at) VALUES(?,?,?,?,?)
    ON CONFLICT(guide_id) DO UPDATE SET rating=excluded.rating,reason=excluded.reason,comment=excluded.comment,submitted_at=excluded.submitted_at`)
    .run(guideId,rating,text(entry.reason,'Feedback reason',{max:240}),text(entry.comment,'Feedback comment',{max:600}),text(entry.submittedAt||new Date().toISOString(),'Feedback date',{max:80}));
}
function transaction(db,callback){
  db.exec('BEGIN IMMEDIATE');
  try{const result=callback();db.exec('COMMIT');return result}
  catch(error){db.exec('ROLLBACK');throw error}
}
function metadata(db,key){
  return db.prepare('SELECT value FROM app_metadata WHERE key=?').get(key)?.value||'';
}
function analytics(db){
  const guideCount=db.prepare('SELECT COUNT(*) AS count FROM guides WHERE archived=0').get().count;
  const totalOpens=db.prepare('SELECT COALESCE(SUM(opens),0) AS count FROM guide_usage WHERE guide_id IN (SELECT id FROM guides WHERE archived=0)').get().count;
  const usedGuides=db.prepare('SELECT COUNT(*) AS count FROM guide_usage WHERE opens>0 AND guide_id IN (SELECT id FROM guides WHERE archived=0)').get().count;
  const feedbackStats=db.prepare(`SELECT COUNT(*) AS count,
    SUM(CASE WHEN rating='yes' THEN 1 ELSE 0 END) AS helpful,
    SUM(CASE WHEN rating='partly' THEN 1 ELSE 0 END) AS partly,
    SUM(CASE WHEN rating='no' THEN 1 ELSE 0 END) AS notHelpful
    FROM guide_feedback`).get();
  const requestStats=db.prepare(`SELECT
    SUM(CASE WHEN type='support' AND status!='Resolved' THEN 1 ELSE 0 END) AS open,
    SUM(CASE WHEN type='support' AND status='Resolved' THEN 1 ELSE 0 END) AS resolved
    FROM requests`).get();
  const topGuides=db.prepare(`SELECT g.id,g.title,g.category,u.opens AS opens
    FROM guide_usage u JOIN guides g ON g.id=u.guide_id
    WHERE g.archived=0 AND u.opens>0
    ORDER BY u.opens DESC,g.title COLLATE NOCASE ASC LIMIT 5`).all();
  const categoryUsage=db.prepare(`SELECT c.name AS category,COUNT(DISTINCT g.id) AS guideCount,COALESCE(SUM(u.opens),0) AS opens
    FROM categories c LEFT JOIN guides g ON g.category=c.name AND g.archived=0
    LEFT JOIN guide_usage u ON u.guide_id=g.id
    GROUP BY c.name ORDER BY c.rowid`).all();
  const recentFeedback=db.prepare(`SELECT f.guide_id AS id,COALESCE(g.title,'Guide feedback') AS title,f.rating,f.reason,f.comment,f.submitted_at AS submittedAt
    FROM guide_feedback f LEFT JOIN guides g ON g.id=f.guide_id
    ORDER BY f.submitted_at DESC LIMIT 6`).all();
  const feedbackCount=Number(feedbackStats.count)||0;
  const helpful=Number(feedbackStats.helpful)||0;
  return {
    guideCount:Number(guideCount)||0,totalOpens:Number(totalOpens)||0,usedGuides:Number(usedGuides)||0,
    feedbackCount,helpful,partly:Number(feedbackStats.partly)||0,notHelpful:Number(feedbackStats.notHelpful)||0,
    helpfulRate:feedbackCount?Math.round(helpful/feedbackCount*100):null,
    openRequests:Number(requestStats.open)||0,resolvedRequests:Number(requestStats.resolved)||0,
    topGuides,categoryUsage,recentFeedback
  };
}
function readState(db){
  const categories=db.prepare('SELECT name FROM categories ORDER BY rowid').all().map(row=>row.name);
  const articles=db.prepare(`SELECT id,title,category,topic,summary,steps_json,keywords_json,video_id,video_title,video_source,video_duration,time,views,updated,archived
    FROM guides ORDER BY rowid`).all().map(row=>({
    id:row.id,title:row.title,category:row.category,topic:row.topic,summary:row.summary,
    steps:parseJSON(row.steps_json,[]),keywords:parseJSON(row.keywords_json,[]),
    videoId:row.video_id,videoTitle:row.video_title,videoSource:row.video_source,videoDuration:row.video_duration,
    time:row.time,views:row.views,updated:row.updated,archived:Boolean(row.archived)
  }));
  const usage=Object.fromEntries(db.prepare('SELECT guide_id,opens FROM guide_usage').all().map(row=>[row.guide_id,row.opens]));
  const feedback=Object.fromEntries(db.prepare('SELECT guide_id,rating,reason,comment,submitted_at FROM guide_feedback').all().map(row=>[row.guide_id,{rating:row.rating,reason:row.reason,comment:row.comment,submittedAt:row.submitted_at}]));
  const requests=db.prepare(`SELECT id,type,title,category,description,steps_json,video_id,video_title,video_source,video_duration,submitted_by,email,priority,status,assignee,updated,unread,published_guide_id,archived FROM requests ORDER BY rowid DESC`).all().map(row=>({
    id:row.id,type:row.type,title:row.title,category:row.category,description:row.description,
    steps:parseJSON(row.steps_json,[]),videoId:row.video_id,videoTitle:row.video_title,
    videoSource:row.video_source,videoDuration:row.video_duration,
    submittedBy:row.submitted_by,email:row.email,priority:row.priority,
    status:row.status,assignee:row.assignee,updated:row.updated,unread:Boolean(row.unread),
    publishedGuideId:row.published_guide_id,archived:Boolean(row.archived)
  }));
  return {categories,articles,usage,feedback,requests,analytics:analytics(db),initialized:articles.length>0,migrationComplete:metadata(db,'browser_storage_migrated')==='1'};
}
function seedDatabase(db,value){
  if(!value||typeof value!=='object'||!Array.isArray(value.categories)||!Array.isArray(value.articles))throw httpError(400,'Initial guide data is invalid');
  transaction(db,()=>{
    if(db.prepare('SELECT COUNT(*) AS count FROM guides').get().count>0)return;
    for(const category of value.categories)ensureCategory(db,category);
    for(const article of value.articles)upsertGuide(db,article);
  });
}
function seedGuideReviewSamples(db){
  if(metadata(db,'guide_review_samples_seeded')==='1')return;
  const guides=[
    {id:'demo-review-guide-approved',title:'Reconnect to the ENS VPN',category:'Connectivity',topic:'VPN connection',summary:'Reconnect using the approved ENS VPN profile after checking your internet connection.',steps:['Confirm that you can open a trusted website without the VPN.','Disconnect the current VPN session, then select the ENS VPN profile.','Sign in using your normal work account and complete the MFA prompt.','Contact IT if the approved profile is missing or connection errors continue.'],keywords:['VPN','remote access','connection'],videoId:'',videoTitle:'',videoSource:'',videoDuration:'',time:'3 min',views:0,updated:'Demo sample',archived:false},
    {id:'demo-review-guide-archived',title:'Set up a shared mailbox in Outlook',category:'Microsoft 365',topic:'Shared mailbox',summary:'Add a shared mailbox in Outlook after access has been granted by its owner.',steps:['Ask the mailbox owner to confirm that access has been granted.','Restart Outlook and check whether the mailbox appears automatically.','If it is still missing, contact IT with the mailbox name.'],keywords:['Outlook','shared mailbox','Microsoft 365'],videoId:'',videoTitle:'',videoSource:'',videoDuration:'',time:'3 min',views:0,updated:'Demo sample',archived:true}
  ];
  const suggestions=[
    {id:'DEMO-REVIEW-APPROVED',type:'knowledge-suggestion',title:guides[0].title,category:guides[0].category,description:guides[0].summary,steps:guides[0].steps,videoId:'',videoTitle:'',videoSource:'',videoDuration:'',submittedBy:'Demo employee',email:'employee@ens.demo',priority:'Normal',status:'Approved',assignee:'Unassigned',updated:'Demo sample',unread:false,publishedGuideId:guides[0].id,archived:false},
    {id:'DEMO-REVIEW-DENIED',type:'knowledge-suggestion',title:'Add a personal email account to Outlook',category:'Microsoft 365',description:'This demo suggestion is retained as an example of a denied submission.',steps:['Use the managed ENS account for work communications.','Contact IT if you need access to another approved mailbox.'],videoId:'',videoTitle:'',videoSource:'',videoDuration:'',submittedBy:'Demo employee',email:'employee@ens.demo',priority:'Normal',status:'Denied',assignee:'Unassigned',updated:'Demo sample',unread:false,publishedGuideId:'',archived:false},
    {id:'DEMO-REVIEW-ARCHIVED-APPROVED',type:'knowledge-suggestion',title:guides[1].title,category:guides[1].category,description:guides[1].summary,steps:guides[1].steps,videoId:'',videoTitle:'',videoSource:'',videoDuration:'',submittedBy:'Demo employee',email:'employee@ens.demo',priority:'Normal',status:'Approved',assignee:'Unassigned',updated:'Demo sample',unread:false,publishedGuideId:guides[1].id,archived:true},
    {id:'DEMO-REVIEW-ARCHIVED-DENIED',type:'knowledge-suggestion',title:'Choose a printer from the managed catalog',category:'Printing',description:'This previously denied demo suggestion has been archived from the review history.',steps:['Check that the printer is listed in the ENS managed printer catalog.','Contact IT if the required printer is not available.'],videoId:'',videoTitle:'',videoSource:'',videoDuration:'',submittedBy:'Demo employee',email:'employee@ens.demo',priority:'Normal',status:'Denied',assignee:'Unassigned',updated:'Demo sample',unread:false,publishedGuideId:'',archived:true}
  ];
  transaction(db,()=>{
    for(const guide of guides)if(!db.prepare('SELECT id FROM guides WHERE id=?').get(guide.id))upsertGuide(db,guide);
    for(const suggestion of suggestions)if(!db.prepare('SELECT id FROM requests WHERE id=?').get(suggestion.id))upsertRequest(db,suggestion);
    db.prepare(`INSERT INTO app_metadata(key,value) VALUES('guide_review_samples_seeded','1')
      ON CONFLICT(key) DO UPDATE SET value='1'`).run();
  });
}
function updateDatabase(db,value,{migration=false}={}){
  if(!value||typeof value!=='object'||Array.isArray(value))throw httpError(400,'Database state is invalid');
  transaction(db,()=>{
    if(migration&&metadata(db,'browser_storage_migrated')==='1')return;
    if(value.categories!==undefined){
      if(!Array.isArray(value.categories))throw httpError(400,'Categories must be a list');
      for(const category of value.categories)ensureCategory(db,category);
    }
    if(value.articles!==undefined){
      if(!Array.isArray(value.articles))throw httpError(400,'Guides must be a list');
      for(const article of value.articles)upsertGuide(db,article);
    }
    if(value.requests!==undefined){
      if(!Array.isArray(value.requests))throw httpError(400,'Requests must be a list');
      for(const request of value.requests)upsertRequest(db,request);
    }
    if(value.feedback!==undefined){
      if(!value.feedback||typeof value.feedback!=='object'||Array.isArray(value.feedback))throw httpError(400,'Feedback must be a record');
      for(const [id,entry] of Object.entries(value.feedback))upsertFeedback(db,id,entry);
    }
    if(migration&&value.usage!==undefined){
      if(!value.usage||typeof value.usage!=='object'||Array.isArray(value.usage))throw httpError(400,'Usage must be a record');
      const upsert=db.prepare(`INSERT INTO guide_usage(guide_id,opens) VALUES(?,?)
        ON CONFLICT(guide_id) DO UPDATE SET opens=MAX(guide_usage.opens,excluded.opens),updated_at=CURRENT_TIMESTAMP`);
      for(const [id,count] of Object.entries(value.usage)){
        const opens=Math.max(0,Math.floor(Number(count)||0));
        if(opens)upsert.run(text(id,'Guide ID',{required:true,max:100}),opens);
      }
    }
    if(migration)db.prepare(`INSERT INTO app_metadata(key,value) VALUES('browser_storage_migrated','1')
      ON CONFLICT(key) DO UPDATE SET value='1'`).run();
  });
}
function deleteReviewedSuggestion(db,value){
  if(!value||typeof value!=='object'||Array.isArray(value))throw httpError(400,'Review deletion details are invalid');
  const id=text(value.id,'Suggestion ID',{required:true,max:100});
  const suppliedGuideId=text(value.publishedGuideId||'','Published guide ID',{max:100});
  transaction(db,()=>{
    const suggestion=db.prepare(`SELECT id,type,title,category,description,steps_json,video_id,video_title,video_source,video_duration,status,published_guide_id
      FROM requests WHERE id=?`).get(id);
    if(!suggestion||suggestion.type!=='knowledge-suggestion')throw httpError(404,'Guide suggestion not found');
    if(!['Approved','Denied'].includes(suggestion.status))throw httpError(409,'Only reviewed guide suggestions can be deleted');
    let guideId=suggestion.published_guide_id;
    if(suggestion.status==='Approved'){
      if(!guideId){
        const matches=db.prepare(`SELECT id FROM guides
          WHERE title=? AND category=? AND summary=? AND steps_json=? AND video_id=? AND video_title=? AND video_source=? AND video_duration=?`).all(
          suggestion.title,suggestion.category,suggestion.description,suggestion.steps_json,suggestion.video_id,suggestion.video_title,suggestion.video_source,suggestion.video_duration
        );
        if(matches.length!==1)throw httpError(409,'The published guide could not be matched safely');
        guideId=matches[0].id;
      }
      if(suppliedGuideId&&suppliedGuideId!==guideId)throw httpError(409,'The published guide link changed; reload the review queue');
      if(!db.prepare('SELECT id FROM guides WHERE id=?').get(guideId))throw httpError(409,'The published guide no longer exists');
    }else if(suppliedGuideId)throw httpError(400,'A denied guide suggestion cannot reference a published guide');
    if(guideId)db.prepare('DELETE FROM guides WHERE id=?').run(guideId);
    db.prepare('DELETE FROM requests WHERE id=?').run(id);
  });
}
export function createSqliteApi(){
  const db=createDatabase();
  async function middleware(request,response,next){
    const pathname=new URL(request.url||'/', 'http://localhost').pathname;
    if(!pathname.startsWith('/api/')){next();return}
    if(!localRequest(request)){jsonResponse(response,403,{error:'The local SQLite API only accepts connections from this computer'});return}
    try{
      if(pathname==='/api/state'&&request.method==='GET'){jsonResponse(response,200,readState(db));return}
      if(pathname==='/api/seed'&&request.method==='POST'){
        seedDatabase(db,await readRequestBody(request));jsonResponse(response,200,readState(db));return
      }
      if(pathname==='/api/guide-review-samples'&&request.method==='POST'){
        seedGuideReviewSamples(db);jsonResponse(response,200,readState(db));return
      }
      if(pathname==='/api/migrate'&&request.method==='POST'){
        updateDatabase(db,await readRequestBody(request),{migration:true});jsonResponse(response,200,readState(db));return
      }
      if(pathname==='/api/state'&&request.method==='PUT'){
        updateDatabase(db,await readRequestBody(request));jsonResponse(response,200,readState(db));return
      }
      if(pathname==='/api/review-delete'&&request.method==='POST'){
        deleteReviewedSuggestion(db,await readRequestBody(request));jsonResponse(response,200,readState(db));return
      }
      if(pathname==='/api/guide-open'&&request.method==='POST'){
        const body=await readRequestBody(request),id=text(body.id,'Guide ID',{required:true,max:100});
        if(!db.prepare('SELECT id FROM guides WHERE id=? AND archived=0').get(id))throw httpError(404,'Guide not found');
        db.prepare(`INSERT INTO guide_usage(guide_id,opens) VALUES(?,1)
          ON CONFLICT(guide_id) DO UPDATE SET opens=guide_usage.opens+1,updated_at=CURRENT_TIMESTAMP`).run(id);
        const state=readState(db);jsonResponse(response,200,{usage:state.usage,analytics:state.analytics});return
      }
      if(pathname.startsWith('/api/')){jsonResponse(response,404,{error:'SQLite API route not found'});return}
      next();
    }catch(error){
      console.error('[ENSight SQLite]',error);
      jsonResponse(response,error.statusCode||500,{error:error.statusCode?error.message:'SQLite operation failed'});
    }
  }
  return {middleware,close:()=>db.close()};
}
