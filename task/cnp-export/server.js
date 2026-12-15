require('dotenv').config();
// CNP EXPORT backend: Express + SQLite. Auth (JWT), per-user resume CRUD, account erase, optional LLM rewrite proxy.
const express = require('express'),
  { DatabaseSync } = require('node:sqlite'),
  bcrypt = require('bcryptjs'),
  jwt = require('jsonwebtoken'),
  rate = require('express-rate-limit'),
  path = require('path');
const SECRET = process.env.JWT_SECRET;
if (!SECRET || SECRET.length < 24) {
  console.error('Set JWT_SECRET (24+ chars)');
  process.exit(1);
}
const db = new DatabaseSync(process.env.DB_FILE || 'cnp.db');
db.exec('PRAGMA journal_mode=WAL');
db.exec('PRAGMA foreign_keys=ON');
db.exec(`CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,email TEXT UNIQUE NOT NULL,hash TEXT NOT NULL,created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS resumes(id TEXT PRIMARY KEY,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,name TEXT NOT NULL,data TEXT NOT NULL,updated INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS idx_resumes_user ON resumes(user_id)`);
const app = express();
app.use(express.json({ limit: '2mb' }));
app.use('/api/auth', rate({ windowMs: 15 * 60 * 1000, max: 40 }));
const tok = (u) => jwt.sign({ uid: u }, SECRET, { expiresIn: '7d' });
const auth = (q, s, n) => {
  try {
    q.uid = jwt.verify((q.headers.authorization || '').replace('Bearer ', ''), SECRET).uid;
    n();
  } catch {
    s.status(401).json({ error: 'Sign in required' });
  }
};
const validId = (id) => /^[\w-]{3,40}$/.test(id);
app.post('/api/auth/register', (q, s) => {
  const { email, password } = q.body || {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '') || (password || '').length < 8)
    return s.status(400).json({ error: 'Valid email and a password of 8+ characters required' });
  try {
    const r = db
      .prepare('INSERT INTO users(email,hash,created) VALUES(?,?,?)')
      .run(email.toLowerCase(), bcrypt.hashSync(password, 12), Date.now());
    s.json({ token: tok(Number(r.lastInsertRowid)) });
  } catch {
    s.status(409).json({ error: 'Email already registered' });
  }
});
app.post('/api/auth/login', (q, s) => {
  const { email, password } = q.body || {},
    u = db.prepare('SELECT * FROM users WHERE email=?').get((email || '').toLowerCase());
  if (!u || !bcrypt.compareSync(password || '', u.hash))
    return s.status(401).json({ error: 'Wrong email or password' });
  s.json({ token: tok(u.id) });
});
app.get('/api/resumes', auth, (q, s) =>
  s.json(
    db
      .prepare('SELECT id,name,updated FROM resumes WHERE user_id=? ORDER BY updated DESC')
      .all(q.uid),
  ),
);
app.get('/api/resumes/:id', auth, (q, s) => {
  const r = db.prepare('SELECT * FROM resumes WHERE id=? AND user_id=?').get(q.params.id, q.uid);
  r ? s.json({ ...r, data: JSON.parse(r.data) }) : s.status(404).json({ error: 'Not found' });
});
app.put('/api/resumes/:id', auth, (q, s) => {
  const { name, data } = q.body || {};
  if (!validId(q.params.id) || typeof data !== 'object' || !data)
    return s.status(400).json({ error: 'Invalid resume' });
  const own = db.prepare('SELECT user_id FROM resumes WHERE id=?').get(q.params.id);
  if (own && own.user_id !== q.uid) return s.status(403).json({ error: 'Not yours' });
  db.prepare(
    'INSERT INTO resumes(id,user_id,name,data,updated) VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,data=excluded.data,updated=excluded.updated',
  ).run(
    q.params.id,
    q.uid,
    String(name || 'Untitled resume').slice(0, 120),
    JSON.stringify(data),
    Date.now(),
  );
  s.json({ ok: true });
});
app.delete('/api/resumes/:id', auth, (q, s) =>
  s.json({
    deleted: db.prepare('DELETE FROM resumes WHERE id=? AND user_id=?').run(q.params.id, q.uid)
      .changes,
  }),
);
app.delete('/api/me', auth, (q, s) => {
  db.prepare('DELETE FROM users WHERE id=?').run(q.uid);
  s.json({ ok: true });
}); // cascades to resumes
// Optional LLM rewrite. Returns a SUGGESTION only; the client applies it after the user confirms.
app.post('/api/ai/rewrite', auth, rate({ windowMs: 60000, max: 20 }), async (q, s) => {
  if (!process.env.ANTHROPIC_API_KEY)
    return s
      .status(501)
      .json({ error: 'ANTHROPIC_API_KEY not configured; use the built-in heuristic engine' });
  const t = String(q.body?.text || '').slice(0, 1500);
  if (!t) return s.status(400).json({ error: 'text required' });
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-6',
        max_tokens: 400,
        system:
          'Rewrite the resume line to be concise and start with a strong action verb. Fix grammar. NEVER add facts, numbers, tools, employers or achievements that are not in the input. If no metric is given, do not invent one. Return only the rewritten line.',
        messages: [{ role: 'user', content: t }],
      }),
    });
    const j = await r.json();
    if (!r.ok) throw Error(j.error?.message || 'LLM error');
    s.json({
      suggestion: j.content
        ?.map((c) => c.text || '')
        .join('')
        .trim(),
    });
  } catch (e) {
    s.status(502).json({ error: e.message });
  }
});
app.use(express.static(path.join(__dirname, 'public')));
app.listen(process.env.PORT || 3000, () =>
  console.log('CNP EXPORT on :' + (process.env.PORT || 3000)),
);
