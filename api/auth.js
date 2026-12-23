/**
 * Amaras Tour — Serverless Authentication API (/api/auth)
 * Provides HMAC-SHA256 signed HttpOnly session cookies for /admin and /staff on Vercel.
 *
 * Optional Vercel Environment Variables:
 * - ADMIN_PASSWORD       : Override plaintext admin password (or use ADMIN_PASSWORD_HASH)
 * - ADMIN_PASSWORD_HASH  : SHA-256 hex of admin password
 * - STAFF_ACCOUNTS_JSON  : JSON array of staff accounts [{ id, login, pass, name, role, active }]
 * - SESSION_SECRET       : Secret key for HMAC-SHA256 cookie signing
 */

const crypto = require('crypto');

const DEFAULT_ADMIN_HASH = 'dc467255a4a8c80ab362d999e4883577f331d481ba9a30b8e5f531f91b2e8630';
const DEFAULT_STAFF_ACCOUNTS = [
  {
    id: 'stf_1',
    login: 'admin',
    pass: 'amaras-big-secret2026$',
    name: 'Главный оператор Amaras',
    role: 'Расписание, заявки и каталог',
    active: true
  }
];

function sha256Hex(str) {
  return crypto.createHash('sha256').update(String(str || ''), 'utf8').digest('hex');
}

function getSessionSecret() {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16) {
    return process.env.SESSION_SECRET;
  }
  const seed = process.env.ADMIN_PASSWORD_HASH || process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_HASH;
  return sha256Hex('amaras-session-key:' + seed);
}

function signToken(payload) {
  const data = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getSessionSecret()).update(data).digest('base64url');
  return data + '.' + sig;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [data, sig] = parts;
  const expected = crypto.createHmac('sha256', getSessionSecret()).update(data).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (!parsed || (parsed.exp && Date.now() > parsed.exp)) return null;
    return parsed;
  } catch (e) {
    return null;
  }
}

function parseCookies(req) {
  const header = (req && req.headers && req.headers.cookie) || '';
  const out = {};
  header.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      out[k] = decodeURIComponent(v);
    }
  });
  return out;
}

function parseJsonBody(req) {
  if (req && req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body);
  }
  if (req && typeof req.body === 'string') {
    try {
      return Promise.resolve(JSON.parse(req.body));
    } catch (e) {
      return Promise.reject(new Error('Invalid JSON body'));
    }
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    return res.status(status).json(data);
  }
  res.statusCode = status;
  if (typeof res.setHeader === 'function') {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
  }
  res.end(JSON.stringify(data));
}

function setSessionCookie(res, name, value, maxAgeSeconds) {
  const secure = process.env.VERCEL || process.env.NODE_ENV === 'production' ? '; Secure' : '';
  const cookie = `${name}=${encodeURIComponent(value)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAgeSeconds}${secure}`;
  if (typeof res.setHeader === 'function') {
    res.setHeader('Set-Cookie', cookie);
  }
}

function getStaffAccountsFromEnv() {
  if (process.env.STAFF_ACCOUNTS_JSON) {
    try {
      const parsed = JSON.parse(process.env.STAFF_ACCOUNTS_JSON);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch (e) { }
  }
  return DEFAULT_STAFF_ACCOUNTS;
}

module.exports = async function handler(req, res) {
  const query = (req && req.query) || {};

  if (req.method === 'GET') {
    const scope = query.scope === 'staff' ? 'staff' : 'admin';
    const cookieName = scope === 'staff' ? 'amaras_staff_session' : 'amaras_admin_session';
    const cookies = parseCookies(req);
    const session = verifyToken(cookies[cookieName]);
    if (!session || session.scope !== scope) {
      return sendJson(res, 200, { ok: true, authenticated: false });
    }
    return sendJson(res, 200, { ok: true, authenticated: true, user: session.user });
  }

  if (req.method === 'DELETE') {
    const scope = query.scope === 'staff' ? 'staff' : 'admin';
    const cookieName = scope === 'staff' ? 'amaras_staff_session' : 'amaras_admin_session';
    setSessionCookie(res, cookieName, '', 0);
    return sendJson(res, 200, { ok: true, authenticated: false });
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }

  let body;
  try {
    body = await parseJsonBody(req);
  } catch (e) {
    return sendJson(res, 400, { ok: false, error: 'Invalid JSON payload' });
  }

  const scope = body.scope === 'staff' ? 'staff' : 'admin';
  const login = String(body.login || '').trim();
  const password = String(body.password || '');

  if (!login || !password) {
    return sendJson(res, 400, { ok: false, error: 'Login and password are required' });
  }

  if (scope === 'admin') {
    const validLogin = login.toLowerCase() === 'admin' || login.toLowerCase() === 'admin@amaras.am';
    const expectedHash = process.env.ADMIN_PASSWORD
      ? sha256Hex(process.env.ADMIN_PASSWORD)
      : (process.env.ADMIN_PASSWORD_HASH || DEFAULT_ADMIN_HASH);
    const validPass = sha256Hex(password) === expectedHash;

    if (!validLogin || !validPass) {
      return sendJson(res, 401, { ok: false, error: 'Invalid admin credentials' });
    }

    const user = {
      id: 'usr_admin',
      name: 'Администратор Amaras',
      login: 'admin',
      email: 'admin@amaras.am',
      role: 'admin',
      avatarText: 'AA'
    };
    const token = signToken({
      scope: 'admin',
      user,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000
    });
    setSessionCookie(res, 'amaras_admin_session', token, 7 * 24 * 60 * 60);
    return sendJson(res, 200, { ok: true, authenticated: true, user });
  }

  // Staff scope
  const accounts = getStaffAccountsFromEnv();
  const matched = accounts.find((a) =>
    a && a.active !== false &&
    String(a.login || '').toLowerCase() === login.toLowerCase() &&
    String(a.pass || '') === password
  );

  if (!matched) {
    return sendJson(res, 401, { ok: false, error: 'Invalid staff credentials' });
  }

  const user = {
    id: matched.id,
    login: matched.login,
    name: matched.name || 'Оператор Amaras',
    role: matched.role || 'Оператор'
  };
  const token = signToken({
    scope: 'staff',
    user,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000
  });
  setSessionCookie(res, 'amaras_staff_session', token, 7 * 24 * 60 * 60);
  return sendJson(res, 200, { ok: true, authenticated: true, user });
};
