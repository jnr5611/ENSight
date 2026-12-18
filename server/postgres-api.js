import { createHash, randomBytes, randomUUID, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { existsSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { promisify } from 'node:util';
import pg from 'pg';

const { Pool } = pg;
const scrypt = promisify(scryptCallback);
const sessionLifetimeMs = 8 * 60 * 60 * 1000;
const loginWindowMs = 15 * 60 * 1000;
const maxLoginAttempts = 10;
const resourceFileMaxBytes = 50 * 1024 * 1024;
const noticeImageMaxBytes = 5 * 1024 * 1024;
const noticeImageTypes = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);
const resourceFileTypes = {
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xls': 'application/vnd.ms-excel',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.ppt': 'application/vnd.ms-powerpoint',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
};

function httpError(status, message) {
  const error = new Error(message);
  error.statusCode = status;
  return error;
}

function jsonResponse(response, status, payload) {
  response.statusCode = status;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.end(JSON.stringify(payload));
}

function readRequestBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    request.on('data', chunk => {
      size += chunk.length;
      if (size > 4 * 1024 * 1024) {
        reject(httpError(413, 'Request body is too large'));
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });
    request.on('end', () => {
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
          reject(httpError(400, 'Request body must be a JSON object'));
          return;
        }
        resolve(body);
      } catch {
        reject(httpError(400, 'Request body must be valid JSON'));
      }
    });
    request.on('error', reject);
  });
}

function readResourceFile(request, maxBytes = resourceFileMaxBytes, tooLargeMessage = 'Files must be 50 MB or smaller') {
  return new Promise((resolve, reject) => {
    const contentLength = Number(request.headers['content-length']);
    if (Number.isFinite(contentLength) && contentLength > maxBytes) {
      request.resume();
      reject(httpError(413, tooLargeMessage));
      return;
    }
    const chunks = [];
    let size = 0;
    let tooLarge = false;
    request.on('data', chunk => {
      size += chunk.length;
      if (size > maxBytes) {
        tooLarge = true;
        chunks.length = 0;
        return;
      }
      if (!tooLarge) chunks.push(chunk);
    });
    request.on('end', () => {
      if (tooLarge) {
        reject(httpError(413, tooLargeMessage));
        return;
      }
      if (!size) {
        reject(httpError(400, 'Choose a file to upload'));
        return;
      }
      resolve(Buffer.concat(chunks));
    });
    request.on('error', reject);
  });
}

function text(value, name, { required = false, max = 2000 } = {}) {
  const result = String(value ?? '').trim();
  if (required && !result) throw httpError(400, `${name} is required`);
  if (result.length > max) throw httpError(400, `${name} is too long`);
  return result;
}

function arrayOfText(value, name, { maxItems = 1000, maxLength = 2000 } = {}) {
  if (value === undefined) return [];
  if (!Array.isArray(value)) throw httpError(400, `${name} must be a list`);
  return value.slice(0, maxItems).map(item => text(item, name, { max: maxLength })).filter(Boolean);
}

function normalizeUsername(value) {
  const username = text(value, 'Username', { required: true, max: 64 }).toLowerCase();
  if (!/^[a-z0-9][a-z0-9._@-]{2,63}$/.test(username)) {
    throw httpError(400, 'Username must be 3–64 characters and use letters, numbers, ., _, @, or -');
  }
  return username;
}

function validatePassword(value) {
  if (typeof value !== 'string' || value.length < 12 || value.length > 256) {
    throw httpError(400, 'Password must be between 12 and 256 characters');
  }
  return value;
}

async function hashPassword(password) {
  const salt = randomBytes(16);
  const derived = await scrypt(password, salt, 64);
  return `scrypt$${salt.toString('base64url')}$${derived.toString('base64url')}`;
}

async function verifyPassword(password, storedHash) {
  const [algorithm, saltText, hashText] = String(storedHash || '').split('$');
  if (algorithm !== 'scrypt' || !saltText || !hashText) return false;
  const expected = Buffer.from(hashText, 'base64url');
  if (expected.length !== 64) return false;
  const actual = await scrypt(password, Buffer.from(saltText, 'base64url'), expected.length);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

function tokenHash(token) {
  return createHash('sha256').update(token).digest('hex');
}

function sessionCookie(token, maxAge) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  return `ensight_session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}${secure}`;
}

function readCookie(request, name) {
  const value = request.headers.cookie || '';
  const pair = value.split(';').map(part => part.trim()).find(part => part.startsWith(`${name}=`));
  return pair ? pair.slice(name.length + 1) : '';
}

function ensureSameOrigin(request) {
  const origin = request.headers.origin;
  if (!origin) return;
  try {
    if (new URL(origin).host !== request.headers.host) {
      throw httpError(403, 'Cross-origin requests are not allowed');
    }
  } catch (error) {
    if (error.statusCode) throw error;
    throw httpError(403, 'Request origin is invalid');
  }
}

async function createSchema(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS categories(
      name TEXT PRIMARY KEY,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS guides(
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL REFERENCES categories(name),
      topic TEXT NOT NULL DEFAULT '',
      summary TEXT NOT NULL DEFAULT '',
      steps_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      keywords_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      video_id TEXT NOT NULL DEFAULT '',
      video_title TEXT NOT NULL DEFAULT '',
      video_source TEXT NOT NULL DEFAULT '',
      video_duration TEXT NOT NULL DEFAULT '',
      time TEXT NOT NULL DEFAULT '3 min',
      views INTEGER NOT NULL DEFAULT 0,
      updated TEXT NOT NULL DEFAULT '',
      archived BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    ALTER TABLE guides ADD COLUMN IF NOT EXISTS department TEXT NOT NULL DEFAULT 'IT Service Delivery';
    ALTER TABLE guides ADD COLUMN IF NOT EXISTS is_sop BOOLEAN NOT NULL DEFAULT FALSE;
    ALTER TABLE guides ADD COLUMN IF NOT EXISTS sop_review_required BOOLEAN NOT NULL DEFAULT FALSE;
    ALTER TABLE guides ADD COLUMN IF NOT EXISTS sop_review_reason TEXT NOT NULL DEFAULT '';
    CREATE TABLE IF NOT EXISTS guide_usage(
      guide_id TEXT PRIMARY KEY REFERENCES guides(id) ON DELETE CASCADE,
      opens INTEGER NOT NULL DEFAULT 0 CHECK(opens >= 0),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS guide_feedback(
      guide_id TEXT PRIMARY KEY REFERENCES guides(id) ON DELETE CASCADE,
      rating TEXT NOT NULL CHECK(rating IN ('yes','partly','no')),
      reason TEXT NOT NULL DEFAULT '',
      comment TEXT NOT NULL DEFAULT '',
      submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS requests(
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL DEFAULT 'support',
      title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      steps_json JSONB NOT NULL DEFAULT '[]'::jsonb,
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
      unread BOOLEAN NOT NULL DEFAULT TRUE,
      published_guide_id TEXT NOT NULL DEFAULT '',
      archived BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS app_metadata(
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS app_users(
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL UNIQUE,
      role TEXT NOT NULL CHECK(role IN ('admin','employee')),
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS auth_sessions(
      token_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,
      expires_at TIMESTAMPTZ NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS resource_files(
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      content_type TEXT NOT NULL,
      size INTEGER NOT NULL CHECK(size > 0),
      data BYTEA NOT NULL,
      created_by TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    ALTER TABLE resource_files ADD COLUMN IF NOT EXISTS created_by TEXT NOT NULL DEFAULT '';
    CREATE TABLE IF NOT EXISTS sop_versions(
      id TEXT PRIMARY KEY,
      guide_id TEXT NOT NULL REFERENCES guides(id) ON DELETE CASCADE,
      version INTEGER NOT NULL CHECK(version > 0),
      snapshot_json JSONB NOT NULL,
      change_summary TEXT NOT NULL DEFAULT '',
      changed_by TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE(guide_id,version)
    );
    CREATE TABLE IF NOT EXISTS sop_reviews(
      id TEXT PRIMARY KEY,
      guide_id TEXT NOT NULL REFERENCES guides(id) ON DELETE CASCADE,
      reason TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Open' CHECK(status IN ('Open','Reviewed')),
      requested_by TEXT NOT NULL DEFAULT '',
      reviewed_by TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      reviewed_at TIMESTAMPTZ
    );
    CREATE TABLE IF NOT EXISTS notices(
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      department TEXT NOT NULL DEFAULT '*',
      created_by TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS notice_messages(
      id TEXT PRIMARY KEY,
      message TEXT NOT NULL,
      department TEXT NOT NULL,
      guide_id TEXT NOT NULL DEFAULT '',
      guide_title TEXT NOT NULL DEFAULT '',
      image_id TEXT REFERENCES resource_files(id),
      created_by TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    ALTER TABLE notice_messages ADD COLUMN IF NOT EXISTS image_id TEXT REFERENCES resource_files(id);
    CREATE TABLE IF NOT EXISTS support_tickets(
      ticket_id TEXT PRIMARY KEY,
      department TEXT NOT NULL DEFAULT '',
      issue TEXT NOT NULL,
      troubleshooting_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      resolution TEXT NOT NULL,
      reference_url TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS auth_sessions_expiry_idx ON auth_sessions(expires_at);
    CREATE INDEX IF NOT EXISTS sop_reviews_open_idx ON sop_reviews(guide_id,status);
    CREATE INDEX IF NOT EXISTS notices_department_created_idx ON notices(department,created_at DESC);
    CREATE INDEX IF NOT EXISTS notice_messages_department_created_idx ON notice_messages(department,created_at);
    CREATE INDEX IF NOT EXISTS support_tickets_search_idx ON support_tickets USING GIN
      (to_tsvector('simple',issue || ' ' || troubleshooting_json::text || ' ' || resolution));
  `);

  const adminUsername = process.env.ENSIGHT_ADMIN_USERNAME;
  const adminPassword = process.env.ENSIGHT_ADMIN_PASSWORD;
  if (Boolean(adminUsername) !== Boolean(adminPassword)) {
    throw new Error('Set both ENSIGHT_ADMIN_USERNAME and ENSIGHT_ADMIN_PASSWORD to bootstrap the first admin');
  }
  if (adminUsername && adminPassword) {
    const username = normalizeUsername(adminUsername);
    const passwordHash = await hashPassword(validatePassword(adminPassword));
    const result = await pool.query(
      `INSERT INTO app_users(id,username,role,password_hash) VALUES($1,$2,'admin',$3)
       ON CONFLICT(username) DO UPDATE SET role='admin',password_hash=EXCLUDED.password_hash
       RETURNING id`,
      [randomUUID(), username, passwordHash],
    );
    await pool.query('DELETE FROM auth_sessions WHERE user_id=$1', [result.rows[0].id]);
  }
}

async function ensureCategory(client, value) {
  const name = text(value, 'Category', { required: true, max: 40 });
  await client.query('INSERT INTO categories(name) VALUES($1) ON CONFLICT(name) DO NOTHING', [name]);
  return name;
}

async function flagSopsForReview(client, category, changedGuideId, reason, requestedBy) {
  const result = await client.query(
    'SELECT id FROM guides WHERE is_sop=TRUE AND archived=FALSE AND category=$1 AND id<>$2 FOR UPDATE',
    [category, changedGuideId],
  );
  for (const row of result.rows) {
    await client.query(
      'UPDATE guides SET sop_review_required=TRUE,sop_review_reason=$2 WHERE id=$1',
      [row.id, reason],
    );
    const openReview = await client.query(
      `SELECT id FROM sop_reviews WHERE guide_id=$1 AND status='Open' LIMIT 1`,
      [row.id],
    );
    if (openReview.rowCount) {
      await client.query(
        'UPDATE sop_reviews SET reason=$2,requested_by=$3,created_at=NOW() WHERE id=$1',
        [openReview.rows[0].id, reason, requestedBy],
      );
    } else {
      await client.query(
        'INSERT INTO sop_reviews(id,guide_id,reason,requested_by) VALUES($1,$2,$3,$4)',
        [randomUUID(), row.id, reason, requestedBy],
      );
    }
  }
}

async function upsertGuide(client, value, { changedBy = 'Administrator' } = {}) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw httpError(400, 'Guide must be an object');
  const id = text(value.id, 'Guide ID', { required: true, max: 100 });
  const title = text(value.title, 'Guide title', { required: true, max: 240 });
  const category = await ensureCategory(client, value.category);
  const department = text(value.department || 'IT Service Delivery', 'Department', { max: 80 });
  const topic = text(value.topic, 'Guide topic', { max: 200 });
  const summary = text(value.summary, 'Guide summary', { max: 2000 });
  const videoId = text(value.videoId, 'Video ID', { max: 40 });
  const videoTitle = text(value.videoTitle, 'Video title', { max: 240 });
  const videoSource = text(value.videoSource, 'Video source', { max: 160 });
  const videoDuration = text(value.videoDuration, 'Video duration', { max: 40 });
  const time = text(value.time || '3 min', 'Read time', { max: 40 });
  const steps = arrayOfText(value.steps, 'Guide steps', { maxItems: 100, maxLength: 4000 });
  const keywords = Array.isArray(value.keywords)
    ? arrayOfText(value.keywords, 'Guide keywords', { maxItems: 100, maxLength: 100 })
    : text(value.keywords || '', 'Guide keywords', { max: 4000 }).split(',').map(item => item.trim()).filter(Boolean);
  const views = Math.max(0, Math.floor(Number(value.views) || 0));
  const previousResult = await client.query(
    `SELECT title,department,category,topic,summary,steps_json,keywords_json,time,video_id,video_title,video_source,video_duration,archived,is_sop
     FROM guides WHERE id=$1 FOR UPDATE`,
    [id],
  );
  const previous = previousResult.rows[0] || null;
  const isSop = value.isSop === undefined ? Boolean(previous?.is_sop) : Boolean(value.isSop);
  const archived = Boolean(value.archived);
  const snapshot = { title, department, category, topic, summary, steps, keywords, time, videoId, videoTitle, videoSource, videoDuration, archived };
  const previousSnapshot = previous ? {
    title: previous.title, department: previous.department, category: previous.category, topic: previous.topic,
    summary: previous.summary, steps: previous.steps_json, keywords: previous.keywords_json,
    time: previous.time, videoId: previous.video_id, videoTitle: previous.video_title,
    videoSource: previous.video_source, videoDuration: previous.video_duration, archived: previous.archived,
  } : null;
  const contentChanged = !previous || JSON.stringify(previousSnapshot) !== JSON.stringify(snapshot);
  await client.query(
    `INSERT INTO guides(id,title,category,topic,summary,steps_json,keywords_json,video_id,video_title,video_source,video_duration,time,views,updated,archived,department,is_sop)
     VALUES($1,$2,$3,$4,$5,$6::jsonb,$7::jsonb,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
     ON CONFLICT(id) DO UPDATE SET title=EXCLUDED.title,category=EXCLUDED.category,topic=EXCLUDED.topic,summary=EXCLUDED.summary,
       steps_json=EXCLUDED.steps_json,keywords_json=EXCLUDED.keywords_json,video_id=EXCLUDED.video_id,video_title=EXCLUDED.video_title,
       video_source=EXCLUDED.video_source,video_duration=EXCLUDED.video_duration,time=EXCLUDED.time,views=EXCLUDED.views,
       updated=EXCLUDED.updated,archived=EXCLUDED.archived,department=EXCLUDED.department,is_sop=EXCLUDED.is_sop`,
    [
      id, title, category, topic, summary, JSON.stringify(steps), JSON.stringify(keywords),
      videoId, videoTitle, videoSource, videoDuration, time, views,
      text(value.updated, 'Updated label', { max: 80 }), archived,
      department, isSop,
    ],
  );
  if (isSop && (!previous?.is_sop || contentChanged)) {
    const versionResult = await client.query('SELECT COALESCE(MAX(version),0) AS version FROM sop_versions WHERE guide_id=$1', [id]);
    const version = Number(versionResult.rows[0].version) + 1;
    await client.query(
      'INSERT INTO sop_versions(id,guide_id,version,snapshot_json,change_summary,changed_by) VALUES($1,$2,$3,$4::jsonb,$5,$6)',
      [randomUUID(), id, version, JSON.stringify(snapshot), previous?.is_sop ? 'Guide content updated' : 'Initial tracked SOP version', text(changedBy, 'Changed by', { max: 160 })],
    );
  }
  if (contentChanged) {
    const reason = previous ? `Related guide updated: ${title}` : `Related guide added: ${title}`;
    for (const affectedCategory of new Set([previous?.category, category].filter(Boolean))) {
      await flagSopsForReview(client, affectedCategory, id, reason, text(changedBy, 'Changed by', { max: 160 }));
    }
  }
}

async function upsertRequest(client, value, { insertOnly = false } = {}) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw httpError(400, 'Request must be an object');
  const id = text(value.id, 'Request ID', { required: true, max: 100 });
  const videoId = text(value.videoId, 'Video ID', { max: 11 });
  if (videoId && !/^[A-Za-z0-9_-]{11}$/.test(videoId)) throw httpError(400, 'Video ID is invalid');
  await client.query(
    `INSERT INTO requests(id,type,title,category,description,steps_json,video_id,video_title,video_source,video_duration,submitted_by,email,priority,status,assignee,updated,unread,published_guide_id,archived)
     VALUES($1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19)
     ON CONFLICT(id) ${insertOnly ? 'DO NOTHING' : `DO UPDATE SET type=EXCLUDED.type,title=EXCLUDED.title,category=EXCLUDED.category,
       description=EXCLUDED.description,steps_json=EXCLUDED.steps_json,video_id=EXCLUDED.video_id,video_title=EXCLUDED.video_title,
       video_source=EXCLUDED.video_source,video_duration=EXCLUDED.video_duration,submitted_by=EXCLUDED.submitted_by,email=EXCLUDED.email,
       priority=EXCLUDED.priority,status=EXCLUDED.status,assignee=EXCLUDED.assignee,updated=EXCLUDED.updated,unread=EXCLUDED.unread,
       published_guide_id=EXCLUDED.published_guide_id,archived=EXCLUDED.archived`}`,
    [
      id, text(value.type || 'support', 'Request type', { max: 80 }),
      text(value.title, 'Request title', { required: true, max: 240 }),
      text(value.category, 'Request category', { max: 100 }),
      text(value.description, 'Request description', { max: 4000 }),
      JSON.stringify(arrayOfText(value.steps, 'Request steps', { maxItems: 100, maxLength: 2000 })),
      videoId, text(value.videoTitle, 'Video title', { max: 240 }), text(value.videoSource, 'Video source', { max: 160 }),
      text(value.videoDuration, 'Video duration', { max: 40 }), text(value.submittedBy, 'Submitter', { max: 160 }),
      text(value.email, 'Email', { max: 254 }), text(value.priority || 'Normal', 'Priority', { max: 40 }),
      text(value.status || 'New', 'Status', { max: 60 }), text(value.assignee || 'Unassigned', 'Assignee', { max: 160 }),
      text(value.updated, 'Updated label', { max: 80 }), value.unread === undefined ? true : Boolean(value.unread),
      text(value.publishedGuideId || '', 'Published guide ID', { max: 100 }), Boolean(value.archived),
    ],
  );
}

async function upsertFeedback(client, id, value) {
  const guideId = text(id, 'Guide ID', { required: true, max: 100 });
  const entry = typeof value === 'string' ? { rating: value } : value;
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) throw httpError(400, 'Feedback must be an object');
  const rating = text(entry.rating, 'Feedback rating', { required: true, max: 20 });
  if (!['yes', 'partly', 'no'].includes(rating)) throw httpError(400, 'Feedback rating is invalid');
  await client.query(
    `INSERT INTO guide_feedback(guide_id,rating,reason,comment,submitted_at) VALUES($1,$2,$3,$4,$5::timestamptz)
     ON CONFLICT(guide_id) DO UPDATE SET rating=EXCLUDED.rating,reason=EXCLUDED.reason,comment=EXCLUDED.comment,submitted_at=EXCLUDED.submitted_at`,
    [
      guideId, rating, text(entry.reason, 'Feedback reason', { max: 240 }),
      text(entry.comment, 'Feedback comment', { max: 600 }),
      text(entry.submittedAt || new Date().toISOString(), 'Feedback date', { max: 80 }),
    ],
  );
}

async function upsertSupportTicket(client, value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw httpError(400, 'Ticket must be an object');
  const ticketId = text(value.ticketId, 'Ticket ID', { required: true, max: 100 });
  const department = text(value.department, 'Ticket department', { max: 80 });
  const issue = text(value.issue, 'Ticket issue', { required: true, max: 2000 });
  const troubleshooting = arrayOfText(value.troubleshooting, 'Troubleshooting steps', { maxItems: 50, maxLength: 2000 });
  const resolution = text(value.resolution, 'Ticket resolution', { required: true, max: 4000 });
  const referenceUrl = text(value.referenceUrl, 'Ticket reference URL', { max: 1000 });
  if (referenceUrl) {
    let parsed;
    try { parsed = new URL(referenceUrl); } catch { throw httpError(400, 'Ticket reference URL is invalid'); }
    if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password) {
      throw httpError(400, 'Ticket reference URL must use HTTP or HTTPS without embedded credentials');
    }
  }
  await client.query(
    `INSERT INTO support_tickets(ticket_id,department,issue,troubleshooting_json,resolution,reference_url,updated_at)
     VALUES($1,$2,$3,$4::jsonb,$5,$6,NOW())
     ON CONFLICT(ticket_id) DO UPDATE SET department=EXCLUDED.department,issue=EXCLUDED.issue,
       troubleshooting_json=EXCLUDED.troubleshooting_json,resolution=EXCLUDED.resolution,
       reference_url=EXCLUDED.reference_url,updated_at=NOW()`,
    [ticketId, department, issue, JSON.stringify(troubleshooting), resolution, referenceUrl],
  );
}

async function transaction(pool, callback) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

async function metadata(client, key) {
  const result = await client.query('SELECT value FROM app_metadata WHERE key=$1', [key]);
  return result.rows[0]?.value || '';
}

async function analytics(client) {
  const [guideCount, totalOpens, usedGuides, feedbackStats, requestStats, topGuides, categoryUsage, recentFeedback] = await Promise.all([
    client.query('SELECT COUNT(*) AS count FROM guides WHERE archived=FALSE'),
    client.query('SELECT COALESCE(SUM(opens),0) AS count FROM guide_usage WHERE guide_id IN (SELECT id FROM guides WHERE archived=FALSE)'),
    client.query('SELECT COUNT(*) AS count FROM guide_usage WHERE opens>0 AND guide_id IN (SELECT id FROM guides WHERE archived=FALSE)'),
    client.query(`SELECT COUNT(*) AS count,
      COUNT(*) FILTER (WHERE rating='yes') AS helpful,
      COUNT(*) FILTER (WHERE rating='partly') AS partly,
      COUNT(*) FILTER (WHERE rating='no') AS "notHelpful" FROM guide_feedback`),
    client.query(`SELECT COUNT(*) FILTER (WHERE type='support' AND status!='Resolved') AS open,
      COUNT(*) FILTER (WHERE type='support' AND status='Resolved') AS resolved FROM requests`),
    client.query(`SELECT g.id,g.title,g.category,u.opens FROM guide_usage u JOIN guides g ON g.id=u.guide_id
      WHERE g.archived=FALSE AND u.opens>0 ORDER BY u.opens DESC,g.title ASC LIMIT 5`),
    client.query(`SELECT c.name AS category,COUNT(DISTINCT g.id) AS "guideCount",COALESCE(SUM(u.opens),0) AS opens
      FROM categories c LEFT JOIN guides g ON g.category=c.name AND g.archived=FALSE
      LEFT JOIN guide_usage u ON u.guide_id=g.id GROUP BY c.name,c.created_at ORDER BY c.created_at,c.name`),
    client.query(`SELECT f.guide_id AS id,COALESCE(g.title,'Guide feedback') AS title,f.rating,f.reason,f.comment,f.submitted_at AS "submittedAt"
      FROM guide_feedback f LEFT JOIN guides g ON g.id=f.guide_id ORDER BY f.submitted_at DESC LIMIT 6`),
  ]);
  const feedbackCount = Number(feedbackStats.rows[0].count) || 0;
  const helpful = Number(feedbackStats.rows[0].helpful) || 0;
  return {
    guideCount: Number(guideCount.rows[0].count) || 0,
    totalOpens: Number(totalOpens.rows[0].count) || 0,
    usedGuides: Number(usedGuides.rows[0].count) || 0,
    feedbackCount, helpful, partly: Number(feedbackStats.rows[0].partly) || 0,
    notHelpful: Number(feedbackStats.rows[0].notHelpful) || 0,
    helpfulRate: feedbackCount ? Math.round(helpful / feedbackCount * 100) : null,
    openRequests: Number(requestStats.rows[0].open) || 0,
    resolvedRequests: Number(requestStats.rows[0].resolved) || 0,
    topGuides: topGuides.rows,
    categoryUsage: categoryUsage.rows.map(row => ({ ...row, guideCount: Number(row.guideCount), opens: Number(row.opens) })),
    recentFeedback: recentFeedback.rows,
  };
}

async function readState(client) {
  const [categoryRows, guideRows, usageRows, feedbackRows, requestRows, initialized, migration, departmentConfigValue] = await Promise.all([
    client.query('SELECT name FROM categories ORDER BY created_at,name'),
    client.query(`SELECT id,title,category,topic,summary,steps_json,keywords_json,video_id,video_title,video_source,video_duration,time,views,updated,archived,department,is_sop,sop_review_required,sop_review_reason,
      COALESCE((SELECT MAX(version) FROM sop_versions WHERE guide_id=guides.id),0) AS sop_version
      FROM guides ORDER BY created_at,id`),
    client.query('SELECT guide_id,opens FROM guide_usage'),
    client.query('SELECT guide_id,rating,reason,comment,submitted_at FROM guide_feedback'),
    client.query(`SELECT id,type,title,category,description,steps_json,video_id,video_title,video_source,video_duration,submitted_by,email,priority,status,assignee,updated,unread,published_guide_id,archived
      FROM requests ORDER BY created_at DESC,id DESC`),
    client.query('SELECT EXISTS(SELECT 1 FROM guides) AS initialized'),
    metadata(client, 'browser_storage_migrated'),
    metadata(client, 'department_config'),
  ]);
  const articles = guideRows.rows.map(row => ({
    id: row.id, title: row.title, category: row.category, topic: row.topic, summary: row.summary,
    steps: row.steps_json, keywords: row.keywords_json, videoId: row.video_id, videoTitle: row.video_title,
    videoSource: row.video_source, videoDuration: row.video_duration, time: row.time, views: row.views,
    updated: row.updated, archived: row.archived, department: row.department || 'IT Service Delivery',
    isSop: row.is_sop, sopVersion: Number(row.sop_version)||0, reviewRequired: row.sop_review_required,
    reviewReason: row.sop_review_reason,
  }));
  const usage = Object.fromEntries(usageRows.rows.map(row => [row.guide_id, row.opens]));
  const feedback = Object.fromEntries(feedbackRows.rows.map(row => [row.guide_id, {
    rating: row.rating, reason: row.reason, comment: row.comment, submittedAt: row.submitted_at,
  }]));
  const requests = requestRows.rows.map(row => ({
    id: row.id, type: row.type, title: row.title, category: row.category, description: row.description,
    steps: row.steps_json, videoId: row.video_id, videoTitle: row.video_title, videoSource: row.video_source,
    videoDuration: row.video_duration, submittedBy: row.submitted_by, email: row.email,
    priority: row.priority, status: row.status, assignee: row.assignee, updated: row.updated,
    unread: row.unread, publishedGuideId: row.published_guide_id, archived: row.archived,
  }));
  let departmentConfig = null;
  try { departmentConfig = departmentConfigValue ? JSON.parse(departmentConfigValue) : null; } catch { departmentConfig = null; }
  return {
    categories: categoryRows.rows.map(row => row.name), articles, usage, feedback, requests,
    departmentConfig,
    analytics: await analytics(client), initialized: initialized.rows[0].initialized,
    migrationComplete: migration === '1',
  };
}

async function seedDatabase(pool, value) {
  if (!value || typeof value !== 'object' || !Array.isArray(value.categories) || !Array.isArray(value.articles)) {
    throw httpError(400, 'Initial guide data is invalid');
  }
  await transaction(pool, async client => {
    const result = await client.query('SELECT COUNT(*) AS count FROM guides');
    if (Number(result.rows[0].count) > 0) return;
    for (const category of value.categories) await ensureCategory(client, category);
    for (const article of value.articles) await upsertGuide(client, article);
  });
}

async function seedGuideReviewSamples(pool) {
  await transaction(pool, async client => {
    if (await metadata(client, 'guide_review_samples_seeded') === '1') return;
    const guides = [
      { id: 'demo-review-guide-approved', title: 'Reconnect to the ENS VPN', category: 'Connectivity', topic: 'VPN connection', summary: 'Reconnect using the approved ENS VPN profile after checking your internet connection.', steps: ['Confirm that you can open a trusted website without the VPN.', 'Disconnect the current VPN session, then select the ENS VPN profile.', 'Sign in using your normal work account and complete the MFA prompt.', 'Contact IT if the approved profile is missing or connection errors continue.'], keywords: ['VPN', 'remote access', 'connection'], videoId: '', videoTitle: '', videoSource: '', videoDuration: '', time: '3 min', views: 0, updated: 'Demo sample', archived: false },
      { id: 'demo-review-guide-archived', title: 'Set up a shared mailbox in Outlook', category: 'Microsoft 365', topic: 'Shared mailbox', summary: 'Add a shared mailbox in Outlook after access has been granted by its owner.', steps: ['Ask the mailbox owner to confirm that access has been granted.', 'Restart Outlook and check whether the mailbox appears automatically.', 'If it is still missing, contact IT with the mailbox name.'], keywords: ['Outlook', 'shared mailbox'], videoId: '', videoTitle: '', videoSource: '', videoDuration: '', time: '3 min', views: 0, updated: 'Demo sample', archived: true },
    ];
    const suggestions = [
      { id: 'DEMO-REVIEW-APPROVED', title: guides[0].title, category: guides[0].category, description: guides[0].summary, steps: guides[0].steps, status: 'Approved', publishedGuideId: guides[0].id, archived: false },
      { id: 'DEMO-REVIEW-DENIED', title: 'Add a personal email account to Outlook', category: 'Microsoft 365', description: 'This demo suggestion is retained as an example of a denied submission.', steps: ['Use the managed ENS account for work communications.', 'Contact IT if you need access to another approved mailbox.'], status: 'Denied', publishedGuideId: '', archived: false },
      { id: 'DEMO-REVIEW-ARCHIVED-APPROVED', title: guides[1].title, category: guides[1].category, description: guides[1].summary, steps: guides[1].steps, status: 'Approved', publishedGuideId: guides[1].id, archived: true },
      { id: 'DEMO-REVIEW-ARCHIVED-DENIED', title: 'Choose a printer from the managed catalog', category: 'Printing', description: 'This previously denied demo suggestion has been archived from the review history.', steps: ['Check that the printer is listed in the ENS managed printer catalog.', 'Contact IT if the required printer is not available.'], status: 'Denied', publishedGuideId: '', archived: true },
    ];
    for (const guide of guides) {
      const exists = await client.query('SELECT 1 FROM guides WHERE id=$1', [guide.id]);
      if (!exists.rowCount) await upsertGuide(client, guide);
    }
    for (const suggestion of suggestions) {
      const exists = await client.query('SELECT 1 FROM requests WHERE id=$1', [suggestion.id]);
      if (!exists.rowCount) {
        await upsertRequest(client, {
          ...suggestion, type: 'knowledge-suggestion', submittedBy: 'Demo employee', email: 'employee@ens.demo',
          priority: 'Normal', assignee: 'Unassigned', updated: 'Demo sample', unread: false, videoId: '',
          videoTitle: '', videoSource: '', videoDuration: '',
        });
      }
    }
    await client.query(
      `INSERT INTO app_metadata(key,value) VALUES('guide_review_samples_seeded','1')
       ON CONFLICT(key) DO UPDATE SET value='1'`,
    );
  });
}

async function updateDatabase(pool, value, { migration = false, role = 'admin', changedBy = 'Administrator' } = {}) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw httpError(400, 'Database state is invalid');
  await transaction(pool, async client => {
    if (migration && await metadata(client, 'browser_storage_migrated') === '1') return;
    if (role !== 'admin') {
      if (value.articles !== undefined || value.categories !== undefined || value.usage !== undefined || value.departmentConfig !== undefined) {
        throw httpError(403, 'Only administrators can change guides, categories, usage, and department resources');
      }
      if (value.requests !== undefined) {
        if (!Array.isArray(value.requests)) throw httpError(400, 'Requests must be a list');
        for (const request of value.requests) {
          const exists = await client.query('SELECT 1 FROM requests WHERE id=$1', [String(request?.id ?? '')]);
          if (exists.rowCount) continue;
          if (request?.type !== 'knowledge-suggestion') continue;
          await upsertRequest(client, {
            ...request, type: 'knowledge-suggestion', status: 'Pending review', unread: true,
            publishedGuideId: '', archived: false, assignee: 'Unassigned',
          }, { insertOnly: true });
        }
      }
      if (value.feedback !== undefined) {
        if (!value.feedback || typeof value.feedback !== 'object' || Array.isArray(value.feedback)) {
          throw httpError(400, 'Feedback must be a record');
        }
        for (const [id, entry] of Object.entries(value.feedback)) await upsertFeedback(client, id, entry);
      }
      return;
    }
    if (value.categories !== undefined) {
      if (!Array.isArray(value.categories)) throw httpError(400, 'Categories must be a list');
      for (const category of value.categories) await ensureCategory(client, category);
    }
    if (value.articles !== undefined) {
      if (!Array.isArray(value.articles)) throw httpError(400, 'Guides must be a list');
      for (const article of value.articles) await upsertGuide(client, article, { changedBy });
    }
    if (value.requests !== undefined) {
      if (!Array.isArray(value.requests)) throw httpError(400, 'Requests must be a list');
      for (const request of value.requests) await upsertRequest(client, request);
    }
    if (value.feedback !== undefined) {
      if (!value.feedback || typeof value.feedback !== 'object' || Array.isArray(value.feedback)) {
        throw httpError(400, 'Feedback must be a record');
      }
      for (const [id, entry] of Object.entries(value.feedback)) await upsertFeedback(client, id, entry);
    }
    if (migration && value.usage !== undefined) {
      if (!value.usage || typeof value.usage !== 'object' || Array.isArray(value.usage)) {
        throw httpError(400, 'Usage must be a record');
      }
      for (const [id, count] of Object.entries(value.usage)) {
        const opens = Math.max(0, Math.floor(Number(count) || 0));
        if (opens) {
          await client.query(
            `INSERT INTO guide_usage(guide_id,opens) VALUES($1,$2)
             ON CONFLICT(guide_id) DO UPDATE SET opens=GREATEST(guide_usage.opens,EXCLUDED.opens),updated_at=NOW()`,
            [text(id, 'Guide ID', { required: true, max: 100 }), opens],
          );
        }
      }
    }
    if (migration) {
      await client.query(
        `INSERT INTO app_metadata(key,value) VALUES('browser_storage_migrated','1')
         ON CONFLICT(key) DO UPDATE SET value='1'`,
      );
    }
  });
}

async function deleteReviewedSuggestion(pool, value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw httpError(400, 'Review deletion details are invalid');
  const id = text(value.id, 'Suggestion ID', { required: true, max: 100 });
  const suppliedGuideId = text(value.publishedGuideId || '', 'Published guide ID', { max: 100 });
  await transaction(pool, async client => {
    const result = await client.query(
      `SELECT id,type,title,category,description,steps_json,video_id,video_title,video_source,video_duration,status,published_guide_id
       FROM requests WHERE id=$1`, [id],
    );
    const suggestion = result.rows[0];
    if (!suggestion || suggestion.type !== 'knowledge-suggestion') throw httpError(404, 'Guide suggestion not found');
    if (!['Approved', 'Denied'].includes(suggestion.status)) throw httpError(409, 'Only reviewed guide suggestions can be deleted');
    let guideId = suggestion.published_guide_id;
    if (suggestion.status === 'Approved') {
      if (!guideId) {
        const matches = await client.query(
          `SELECT id FROM guides WHERE title=$1 AND category=$2 AND summary=$3 AND steps_json=$4::jsonb
            AND video_id=$5 AND video_title=$6 AND video_source=$7 AND video_duration=$8`,
          [suggestion.title, suggestion.category, suggestion.description, JSON.stringify(suggestion.steps_json),
            suggestion.video_id, suggestion.video_title, suggestion.video_source, suggestion.video_duration],
        );
        if (matches.rowCount !== 1) throw httpError(409, 'The published guide could not be matched safely');
        guideId = matches.rows[0].id;
      }
      if (suppliedGuideId && suppliedGuideId !== guideId) throw httpError(409, 'The published guide link changed; reload the review queue');
      const guide = await client.query('SELECT id FROM guides WHERE id=$1', [guideId]);
      if (!guide.rowCount) throw httpError(409, 'The published guide no longer exists');
    } else if (suppliedGuideId) {
      throw httpError(400, 'A denied guide suggestion cannot reference a published guide');
    }
    if (guideId) await client.query('DELETE FROM guides WHERE id=$1', [guideId]);
    await client.query('DELETE FROM requests WHERE id=$1', [id]);
  });
}

function publicUser(user) {
  return { id: user.id, username: user.username, role: user.role, createdAt: user.created_at };
}

export async function createPostgresApi() {
  const connectionString = process.env.DATABASE_URL || process.env.ENSIGHT_DATABASE_URL;
  if (!connectionString) throw new Error('Set DATABASE_URL (or ENSIGHT_DATABASE_URL) to connect ENSight to PostgreSQL');
  const pool = new Pool({ connectionString, max: 10 });
  pool.on('error', error => console.error('[ENSight PostgreSQL] Idle client error', error));
  try {
    await createSchema(pool);
  } catch (error) {
    await pool.end();
    throw error;
  }
  const loginAttempts = new Map();
  const dummyPasswordHash = await hashPassword(randomBytes(32).toString('base64url'));

  async function authenticatedUser(request) {
    const token = readCookie(request, 'ensight_session');
    if (!token) return null;
    const result = await pool.query(
      `SELECT u.id,u.username,u.role,u.created_at FROM auth_sessions s JOIN app_users u ON u.id=s.user_id
       WHERE s.token_hash=$1 AND s.expires_at>NOW()`,
      [tokenHash(token)],
    );
    return result.rows[0] || null;
  }

  async function requireUser(request) {
    const user = await authenticatedUser(request);
    if (!user) throw httpError(401, 'Please sign in to continue');
    return user;
  }

  async function requireAdmin(request) {
    const user = await requireUser(request);
    if (user.role !== 'admin') throw httpError(403, 'Administrator access is required');
    return user;
  }

  async function middleware(request, response, next) {
    const pathname = new URL(request.url || '/', 'http://localhost').pathname;
    if (!pathname.startsWith('/api/')) {
      next();
      return;
    }
    try {
      if (pathname === '/api/auth/session' && request.method === 'GET') {
        const user = await authenticatedUser(request);
        jsonResponse(response, 200, { user: user ? publicUser(user) : null });
        return;
      }
      if (pathname === '/api/auth/login' && request.method === 'POST') {
        ensureSameOrigin(request);
        const address = request.socket.remoteAddress || 'unknown';
        const now = Date.now();
        if (loginAttempts.size > 10000) {
          for (const [ip, times] of loginAttempts) {
            if (!times.some(time => now - time < loginWindowMs)) loginAttempts.delete(ip);
          }
        }
        const recent = (loginAttempts.get(address) || []).filter(time => now - time < loginWindowMs);
        if (recent.length >= maxLoginAttempts) throw httpError(429, 'Too many sign-in attempts. Try again in 15 minutes.');
        const body = await readRequestBody(request);
        const username = normalizeUsername(body.username);
        const password = typeof body.password === 'string' && body.password.length <= 256 ? body.password : '';
        const result = await pool.query(
          'SELECT id,username,role,password_hash,created_at FROM app_users WHERE username=$1',
          [username],
        );
        const user = result.rows[0];
        const valid = await verifyPassword(password, user?.password_hash || dummyPasswordHash);
        if (!valid) {
          recent.push(now);
          loginAttempts.set(address, recent);
          throw httpError(401, 'Username or password is incorrect');
        }
        loginAttempts.delete(address);
        const token = randomBytes(32).toString('base64url');
        await pool.query('DELETE FROM auth_sessions WHERE expires_at<=NOW()');
        await pool.query(
          'INSERT INTO auth_sessions(token_hash,user_id,expires_at) VALUES($1,$2,$3)',
          [tokenHash(token), user.id, new Date(now + sessionLifetimeMs)],
        );
        response.setHeader('Set-Cookie', sessionCookie(token, sessionLifetimeMs / 1000));
        jsonResponse(response, 200, { user: publicUser(user) });
        return;
      }
      if (pathname === '/api/auth/logout' && request.method === 'POST') {
        ensureSameOrigin(request);
        const token = readCookie(request, 'ensight_session');
        if (token) await pool.query('DELETE FROM auth_sessions WHERE token_hash=$1', [tokenHash(token)]);
        response.setHeader('Set-Cookie', sessionCookie('', 0));
        jsonResponse(response, 200, { ok: true });
        return;
      }

      const user = await requireUser(request);
      if (pathname === '/api/notice-hub' && request.method === 'GET') {
        const department = text(new URL(request.url || '/', 'http://localhost').searchParams.get('department'), 'Department', { required: true, max: 80 });
        const [noticeRows, messageRows] = await Promise.all([
          pool.query(
            `SELECT id,title,body,department,created_by,created_at FROM notices
             WHERE department='*' OR department=$1 ORDER BY created_at DESC LIMIT 100`,
            [department],
          ),
          pool.query(
            `SELECT recent.id,recent.message,recent.department,recent.guide_id,recent.guide_title,recent.image_id,
                    image.name AS image_name,recent.created_by,recent.created_at
             FROM (SELECT id,message,department,guide_id,guide_title,image_id,created_by,created_at FROM notice_messages
               WHERE department='*' OR department=$1 ORDER BY created_at DESC LIMIT 300) recent
             LEFT JOIN resource_files image ON image.id=recent.image_id
             ORDER BY recent.created_at ASC`,
            [department],
          ),
        ]);
        jsonResponse(response, 200, {
          notices: noticeRows.rows.map(row => ({
            id: row.id, title: row.title, body: row.body, department: row.department,
            createdBy: row.created_by, createdAt: row.created_at,
          })),
          messages: messageRows.rows.map(row => ({
            id: row.id, message: row.message, department: row.department, guideId: row.guide_id,
            guideTitle: row.guide_title, imageId: row.image_id||'', imageName: row.image_name||'',
            createdBy: row.created_by, createdAt: row.created_at,
          })),
        });
        return;
      }
      if (pathname === '/api/notices' && request.method === 'POST') {
        ensureSameOrigin(request);
        const body = await readRequestBody(request);
        const title = text(body.title, 'Notice title', { required: true, max: 160 });
        const noticeBody = text(body.body, 'Notice update', { required: true, max: 2000 });
        const department = body.department === '*' ? '*' : text(body.department, 'Department', { required: true, max: 80 });
        const id = randomUUID();
        const result = await pool.query(
          `INSERT INTO notices(id,title,body,department,created_by)
           VALUES($1,$2,$3,$4,$5) RETURNING id,title,body,department,created_by,created_at`,
          [id, title, noticeBody, department, user.username],
        );
        const row = result.rows[0];
        jsonResponse(response, 201, { notice: {
          id: row.id, title: row.title, body: row.body, department: row.department,
          createdBy: row.created_by, createdAt: row.created_at,
        } });
        return;
      }
      const noticeMatch = pathname.match(/^\/api\/notices\/([^/]+)$/);
      if (noticeMatch && request.method === 'DELETE') {
        ensureSameOrigin(request);
        await requireAdmin(request);
        const noticeId = text(decodeURIComponent(noticeMatch[1]), 'Notice ID', { required: true, max: 100 });
        const result = await pool.query('DELETE FROM notices WHERE id=$1 RETURNING id', [noticeId]);
        if (!result.rowCount) throw httpError(404, 'Notice not found');
        jsonResponse(response, 200, { ok: true });
        return;
      }
      if (pathname === '/api/notice-images' && request.method === 'POST') {
        ensureSameOrigin(request);
        const url = new URL(request.url || '/', 'http://localhost');
        const name = text(url.searchParams.get('name'), 'Image name', { required: true, max: 255 })
          .replace(/[\\/\u0000-\u001f\u007f]/g, '_');
        const contentType = String(request.headers['content-type']||'').split(';')[0].trim().toLowerCase();
        const extension = name.slice(name.lastIndexOf('.')).toLowerCase();
        if (!noticeImageTypes.has(contentType)||resourceFileTypes[extension]!==contentType) {
          request.resume();
          throw httpError(415, 'Choose a PNG, JPEG, WebP, or GIF image whose extension matches its file type');
        }
        const data = await readResourceFile(request, noticeImageMaxBytes, 'Chat images must be 5 MB or smaller');
        const id = randomUUID();
        await pool.query(
          'INSERT INTO resource_files(id,name,content_type,size,data,created_by) VALUES($1,$2,$3,$4,$5,$6)',
          [id, name, contentType, data.length, data, user.username],
        );
        jsonResponse(response, 201, { file: { id, name, type: contentType, size: data.length } });
        return;
      }
      const noticeImageMatch = pathname.match(/^\/api\/notice-images\/([0-9a-f-]{36})$/i);
      if (noticeImageMatch && request.method === 'GET') {
        const result = await pool.query(
          'SELECT name,content_type,size,data FROM resource_files WHERE id=$1 AND content_type LIKE $2',
          [noticeImageMatch[1], 'image/%'],
        );
        if (!result.rowCount) throw httpError(404, 'Chat image not found');
        const image = result.rows[0];
        response.statusCode = 200;
        response.setHeader('Content-Type', image.content_type);
        response.setHeader('Content-Length', image.size);
        response.setHeader('Content-Disposition', `inline; filename*=UTF-8''${encodeURIComponent(image.name)}`);
        response.setHeader('Cache-Control', 'private, no-store');
        response.setHeader('X-Content-Type-Options', 'nosniff');
        response.end(image.data);
        return;
      }
      if (noticeImageMatch && request.method === 'DELETE') {
        ensureSameOrigin(request);
        const image = await pool.query('SELECT created_by FROM resource_files WHERE id=$1 AND content_type LIKE $2', [noticeImageMatch[1], 'image/%']);
        if (!image.rowCount) throw httpError(404, 'Chat image not found');
        if (image.rows[0].created_by!==user.username&&user.role!=='admin') throw httpError(403, 'You cannot remove this chat image');
        const referenced = await pool.query('SELECT 1 FROM notice_messages WHERE image_id=$1 LIMIT 1', [noticeImageMatch[1]]);
        if (referenced.rowCount) throw httpError(409, 'This image is already attached to a chat message');
        await pool.query('DELETE FROM resource_files WHERE id=$1', [noticeImageMatch[1]]);
        jsonResponse(response, 200, { ok: true });
        return;
      }
      if (pathname === '/api/notice-messages' && request.method === 'POST') {
        ensureSameOrigin(request);
        const body = await readRequestBody(request);
        const message = text(body.message, 'Message', { max: 1000 });
        const department = text(body.department, 'Department', { required: true, max: 80 });
        const guideId = text(body.guideId, 'Guide ID', { max: 100 });
        const imageId = text(body.imageId, 'Image ID', { max: 36 });
        if (!message&&!imageId) throw httpError(400, 'Add a message or attach an image');
        let guideTitle = '';
        if (guideId) {
          const guide = await pool.query('SELECT title FROM guides WHERE id=$1 AND archived=FALSE', [guideId]);
          if (!guide.rowCount) throw httpError(404, 'Published guide not found');
          guideTitle = guide.rows[0].title;
        }
        let imageName = '';
        if (imageId) {
          const image = await pool.query(
            'SELECT name,content_type FROM resource_files WHERE id=$1 AND created_by=$2',
            [imageId, user.username],
          );
          if (!image.rowCount||!noticeImageTypes.has(image.rows[0].content_type)) throw httpError(404, 'Uploaded chat image not found');
          imageName = image.rows[0].name;
        }
        const result = await pool.query(
          `INSERT INTO notice_messages(id,message,department,guide_id,guide_title,image_id,created_by)
           VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING id,message,department,guide_id,guide_title,image_id,created_by,created_at`,
          [randomUUID(), message, department, guideId, guideTitle, imageId||null, user.username],
        );
        const row = result.rows[0];
        jsonResponse(response, 201, { message: {
          id: row.id, message: row.message, department: row.department, guideId: row.guide_id,
          guideTitle: row.guide_title, imageId: row.image_id||'', imageName,
          createdBy: row.created_by, createdAt: row.created_at,
        } });
        return;
      }
      if (pathname === '/api/support-tickets/search' && request.method === 'GET') {
        const searchUrl = new URL(request.url || '/', 'http://localhost');
        const query = text(searchUrl.searchParams.get('q'), 'Search query', { required: true, max: 500 });
        const department = text(searchUrl.searchParams.get('department'), 'Department', { max: 80 });
        const terms = [...new Set(query.match(/[a-z0-9]{3,}/gi) || [])].slice(0, 12);
        if (!terms.length) {
          jsonResponse(response, 200, { tickets: [], sourceConfigured: false });
          return;
        }
        const tsQuery = terms.map(term => `${term}:*`).join(' | ');
        const [ticketRows, countResult] = await Promise.all([
          pool.query(
            `SELECT ticket_id,department,issue,troubleshooting_json,resolution,reference_url
             FROM support_tickets
             WHERE (department='' OR department=$1)
               AND to_tsvector('simple',issue || ' ' || troubleshooting_json::text || ' ' || resolution)
                   @@ to_tsquery('simple',$2)
             ORDER BY ts_rank(to_tsvector('simple',issue || ' ' || troubleshooting_json::text || ' ' || resolution),
                              to_tsquery('simple',$2)) DESC,updated_at DESC
             LIMIT 5`,
            [department, tsQuery],
          ),
          pool.query('SELECT EXISTS(SELECT 1 FROM support_tickets) AS configured'),
        ]);
        jsonResponse(response, 200, {
          tickets: ticketRows.rows.map(row => ({
            ticketId: row.ticket_id, department: row.department, issue: row.issue,
            troubleshooting: row.troubleshooting_json, resolution: row.resolution,
            referenceUrl: row.reference_url, demo: false,
          })),
          sourceConfigured: countResult.rows[0].configured,
        });
        return;
      }
      if (pathname === '/api/support-tickets/import' && request.method === 'POST') {
        ensureSameOrigin(request);
        await requireAdmin(request);
        const body = await readRequestBody(request);
        if (!Array.isArray(body.tickets) || !body.tickets.length || body.tickets.length > 1000) {
          throw httpError(400, 'Import between 1 and 1000 ticket records');
        }
        await transaction(pool, async client => {
          for (const ticket of body.tickets) await upsertSupportTicket(client, ticket);
        });
        jsonResponse(response, 200, { imported: body.tickets.length });
        return;
      }
      const sopVersionsMatch = pathname.match(/^\/api\/sops\/([^/]+)\/versions$/);
      if (sopVersionsMatch && request.method === 'GET') {
        const guideId = text(decodeURIComponent(sopVersionsMatch[1]), 'Guide ID', { required: true, max: 100 });
        const guide = await pool.query('SELECT is_sop FROM guides WHERE id=$1', [guideId]);
        if (!guide.rowCount || !guide.rows[0].is_sop) throw httpError(404, 'Tracked SOP not found');
        const result = await pool.query(
          `SELECT version,snapshot_json,change_summary,changed_by,created_at
           FROM sop_versions WHERE guide_id=$1 ORDER BY version`,
          [guideId],
        );
        jsonResponse(response, 200, { versions: result.rows.map(row => ({
          version: row.version, snapshot: row.snapshot_json, changeSummary: row.change_summary,
          changedBy: row.changed_by, changedAt: row.created_at,
        })) });
        return;
      }
      const sopReviewMatch = pathname.match(/^\/api\/sops\/([^/]+)\/review$/);
      if (sopReviewMatch && request.method === 'POST') {
        ensureSameOrigin(request);
        await requireAdmin(request);
        const guideId = text(decodeURIComponent(sopReviewMatch[1]), 'Guide ID', { required: true, max: 100 });
        const updated = await transaction(pool, async client => {
          const guide = await client.query('SELECT id,is_sop,sop_review_required FROM guides WHERE id=$1 FOR UPDATE', [guideId]);
          if (!guide.rowCount || !guide.rows[0].is_sop) throw httpError(404, 'Tracked SOP not found');
          if (!guide.rows[0].sop_review_required) throw httpError(409, 'This SOP has no pending review');
          await client.query('UPDATE guides SET sop_review_required=FALSE,sop_review_reason=$2 WHERE id=$1', [guideId, '']);
          await client.query(
            `UPDATE sop_reviews SET status='Reviewed',reviewed_by=$2,reviewed_at=NOW()
             WHERE guide_id=$1 AND status='Open'`,
            [guideId, user.username],
          );
          const versions = await client.query('SELECT COALESCE(MAX(version),0) AS version FROM sop_versions WHERE guide_id=$1', [guideId]);
          const reviewedGuide = await client.query(
            'SELECT id,title,category,department,is_sop,sop_review_required,sop_review_reason FROM guides WHERE id=$1',
            [guideId],
          );
          return { ...reviewedGuide.rows[0], sop_version: Number(versions.rows[0].version) };
        });
        jsonResponse(response, 200, { article: {
          id: updated.id, title: updated.title, category: updated.category, department: updated.department,
          isSop: updated.is_sop, sopVersion: updated.sop_version, reviewRequired: updated.sop_review_required,
          reviewReason: updated.sop_review_reason,
        } });
        return;
      }
      if (pathname === '/api/resource-files' && request.method === 'POST') {
        ensureSameOrigin(request);
        await requireAdmin(request);
        const name = text(new URL(request.url || '/', 'http://localhost').searchParams.get('name'), 'File name', { required: true, max: 255 })
          .replace(/[\\/\u0000-\u001f\u007f]/g, '_');
        const extension = name.slice(name.lastIndexOf('.')).toLowerCase();
        const fileType = resourceFileTypes[extension];
        if (!fileType) throw httpError(415, 'Choose a PDF, Office document, image, or video file');
        const receivedType = String(request.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
        if (receivedType && receivedType !== fileType && receivedType !== 'application/octet-stream') {
          throw httpError(415, 'The file type does not match its extension');
        }
        const data = await readResourceFile(request);
        const id = randomUUID();
        await pool.query(
          'INSERT INTO resource_files(id,name,content_type,size,data) VALUES($1,$2,$3,$4,$5)',
          [id, name, fileType, data.length, data],
        );
        jsonResponse(response, 201, { file: { id, name, type: fileType, size: data.length } });
        return;
      }
      const resourceFileMatch = pathname.match(/^\/api\/resource-files\/([0-9a-f-]{36})$/i);
      if (resourceFileMatch && request.method === 'GET') {
        const result = await pool.query(
          'SELECT name,content_type,size,data FROM resource_files WHERE id=$1',
          [resourceFileMatch[1]],
        );
        if (!result.rowCount) throw httpError(404, 'Resource file not found');
        const file = result.rows[0];
        const inline = file.content_type === 'application/pdf' || file.content_type.startsWith('image/') || file.content_type.startsWith('video/');
        response.statusCode = 200;
        response.setHeader('Content-Type', file.content_type);
        response.setHeader('Content-Length', file.size);
        response.setHeader('Content-Disposition', `${inline ? 'inline' : 'attachment'}; filename*=UTF-8''${encodeURIComponent(file.name)}`);
        response.setHeader('Cache-Control', 'private, no-store');
        response.setHeader('X-Content-Type-Options', 'nosniff');
        response.end(file.data);
        return;
      }
      if (resourceFileMatch && request.method === 'DELETE') {
        ensureSameOrigin(request);
        await requireAdmin(request);
        await pool.query('DELETE FROM resource_files WHERE id=$1', [resourceFileMatch[1]]);
        jsonResponse(response, 200, { ok: true });
        return;
      }
      if (pathname === '/api/users' && request.method === 'GET') {
        await requireAdmin(request);
        const result = await pool.query('SELECT id,username,role,created_at FROM app_users ORDER BY username');
        jsonResponse(response, 200, { users: result.rows.map(publicUser) });
        return;
      }
      if (pathname === '/api/users' && request.method === 'POST') {
        ensureSameOrigin(request);
        await requireAdmin(request);
        const body = await readRequestBody(request);
        const username = normalizeUsername(body.username);
        const passwordHash = await hashPassword(validatePassword(body.password));
        const role = body.role === 'admin' ? 'admin' : body.role === 'employee' ? 'employee' : null;
        if (!role) throw httpError(400, 'Choose a valid account role');
        try {
          const result = await pool.query(
            'INSERT INTO app_users(id,username,role,password_hash) VALUES($1,$2,$3,$4) RETURNING id,username,role,created_at',
            [randomUUID(), username, role, passwordHash],
          );
          jsonResponse(response, 201, { user: publicUser(result.rows[0]) });
        } catch (error) {
          if (error.code === '23505') throw httpError(409, 'That username is already in use');
          throw error;
        }
        return;
      }
      if (pathname === '/api/state' && request.method === 'GET') {
        jsonResponse(response, 200, await readState(pool));
        return;
      }
      if (pathname === '/api/seed' && request.method === 'POST') {
        await requireAdmin(request);
        await seedDatabase(pool, await readRequestBody(request));
        jsonResponse(response, 200, await readState(pool));
        return;
      }
      if (pathname === '/api/guide-review-samples' && request.method === 'POST') {
        await requireAdmin(request);
        await seedGuideReviewSamples(pool);
        jsonResponse(response, 200, await readState(pool));
        return;
      }
      if (pathname === '/api/migrate' && request.method === 'POST') {
        await requireAdmin(request);
        await updateDatabase(pool, await readRequestBody(request), { migration: true, changedBy: user.username });
        jsonResponse(response, 200, await readState(pool));
        return;
      }
      if (pathname === '/api/state' && request.method === 'PUT') {
        ensureSameOrigin(request);
        await updateDatabase(pool, await readRequestBody(request), { role: user.role, changedBy: user.username });
        jsonResponse(response, 200, await readState(pool));
        return;
      }
      if (pathname === '/api/review-delete' && request.method === 'POST') {
        ensureSameOrigin(request);
        await requireAdmin(request);
        await deleteReviewedSuggestion(pool, await readRequestBody(request));
        jsonResponse(response, 200, await readState(pool));
        return;
      }
      if (pathname === '/api/guide-open' && request.method === 'POST') {
        ensureSameOrigin(request);
        const body = await readRequestBody(request);
        const id = text(body.id, 'Guide ID', { required: true, max: 100 });
        const result = await pool.query('SELECT id FROM guides WHERE id=$1 AND archived=FALSE', [id]);
        if (!result.rowCount) throw httpError(404, 'Guide not found');
        await pool.query(
          `INSERT INTO guide_usage(guide_id,opens) VALUES($1,1)
           ON CONFLICT(guide_id) DO UPDATE SET opens=guide_usage.opens+1,updated_at=NOW()`,
          [id],
        );
        const state = await readState(pool);
        jsonResponse(response, 200, { usage: state.usage, analytics: state.analytics });
        return;
      }
      if (pathname.startsWith('/api/')) {
        jsonResponse(response, 404, { error: 'PostgreSQL API route not found' });
        return;
      }
      next();
    } catch (error) {
      if (error.statusCode) {
        jsonResponse(response, error.statusCode, { error: error.message });
        return;
      }
      console.error('[ENSight PostgreSQL]', error);
      jsonResponse(response, 500, { error: 'PostgreSQL operation failed' });
    }
  }

  return { middleware, close: () => pool.end() };
}

export async function importSqliteDatabase(sqlitePath) {
  const connectionString = process.env.DATABASE_URL || process.env.ENSIGHT_DATABASE_URL;
  if (!connectionString) throw new Error('Set DATABASE_URL (or ENSIGHT_DATABASE_URL) to connect ENSight to PostgreSQL');
  if (!existsSync(sqlitePath)) throw new Error(`SQLite database file was not found: ${sqlitePath}`);
  const sqlite = new DatabaseSync(sqlitePath, { readOnly: true });
  const pool = new Pool({ connectionString, max: 2 });
  try {
    await createSchema(pool);
    const existing = await pool.query(`SELECT
      (SELECT COUNT(*) FROM categories) AS categories,
      (SELECT COUNT(*) FROM guides) AS guides,
      (SELECT COUNT(*) FROM guide_usage) AS usage,
      (SELECT COUNT(*) FROM guide_feedback) AS feedback,
      (SELECT COUNT(*) FROM requests) AS requests,
      (SELECT COUNT(*) FROM app_metadata) AS metadata`);
    if (Object.values(existing.rows[0]).some(count => Number(count) > 0)) {
      throw new Error('PostgreSQL already contains app data; import stopped without changing either database');
    }
    const oldCategories = sqlite.prepare('SELECT name FROM categories ORDER BY rowid').all();
    const oldGuides = sqlite.prepare('SELECT * FROM guides ORDER BY rowid').all();
    const oldUsage = sqlite.prepare('SELECT guide_id,opens FROM guide_usage').all();
    const oldFeedback = sqlite.prepare('SELECT guide_id,rating,reason,comment,submitted_at FROM guide_feedback').all();
    const oldRequests = sqlite.prepare('SELECT * FROM requests ORDER BY rowid').all();
    const oldMetadata = sqlite.prepare('SELECT key,value FROM app_metadata').all();
    const parse = (value, fallback) => {
      try { return JSON.parse(value); } catch { return fallback; }
    };

    await transaction(pool, async client => {
      for (const category of oldCategories) await ensureCategory(client, category.name);
      for (const row of oldGuides) {
        await upsertGuide(client, {
          id: row.id, title: row.title, category: row.category, topic: row.topic, summary: row.summary,
          steps: parse(row.steps_json, []), keywords: parse(row.keywords_json, []), videoId: row.video_id,
          videoTitle: row.video_title, videoSource: row.video_source, videoDuration: row.video_duration,
          time: row.time, views: row.views, updated: row.updated, archived: Boolean(row.archived),
        });
      }
      for (const row of oldUsage) {
        await client.query('INSERT INTO guide_usage(guide_id,opens) VALUES($1,$2) ON CONFLICT(guide_id) DO NOTHING', [row.guide_id, row.opens]);
      }
      for (const row of oldFeedback) {
        await upsertFeedback(client, row.guide_id, {
          rating: row.rating, reason: row.reason, comment: row.comment, submittedAt: row.submitted_at,
        });
      }
      for (const row of oldRequests) {
        await upsertRequest(client, {
          id: row.id, type: row.type, title: row.title, category: row.category, description: row.description,
          steps: parse(row.steps_json, []), videoId: row.video_id, videoTitle: row.video_title,
          videoSource: row.video_source, videoDuration: row.video_duration, submittedBy: row.submitted_by,
          email: row.email, priority: row.priority, status: row.status, assignee: row.assignee, updated: row.updated,
          unread: Boolean(row.unread), publishedGuideId: row.published_guide_id, archived: Boolean(row.archived),
        });
      }
      for (const row of oldMetadata) {
        await client.query(
          'INSERT INTO app_metadata(key,value) VALUES($1,$2) ON CONFLICT(key) DO NOTHING',
          [row.key, row.value],
        );
      }
    });
    return { categories: oldCategories.length, guides: oldGuides.length, requests: oldRequests.length };
  } finally {
    sqlite.close();
    await pool.end();
  }
}
