const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');

const PORT = Number(process.env.PORT) || 8080;
const ROOT = path.resolve(__dirname, '..');
const JWT_SECRET = process.env.JWT_SECRET || 'ie-rca-capa-dev-secret-change-in-prod';

const ALLOWED_EXACT = new Set([
  'index.html',
  'style.css',
  'app.js',
  'IE_RCA_4W1H_Fishbone_WI_Audit_CAPA_v2.html'
]);

const ALLOWED_VENDOR = new Set([
  'vendor/chart.umd.min.js',
  'vendor/lucide.min.js',
  'vendor/xlsx.full.min.js'
]);

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

let dbReadyPromise = null;
function ensureDbReady() {
  if (!dbReadyPromise) dbReadyPromise = db.initDb();
  return dbReadyPromise;
}

app.use(async (req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  try {
    await ensureDbReady();
    next();
  } catch (err) {
    res.status(500).json({ error: 'Database init failed: ' + err.message });
  }
});

function requireAuth(req, res, next) {
  const hdr = req.headers.authorization || '';
  const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : '';
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (_e) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// =====================================================================
// API ROUTES
// =====================================================================
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', db: db.getDbMode(), time: new Date().toISOString() });
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const username = String(req.body?.username || '').trim();
    const password = String(req.body?.password || '');
    if (!username || !password) return res.status(400).json({ error: 'กรุณากรอกชื่อผู้ใช้และรหัสผ่าน' });

    const user = await db.findUser(username);
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' });
    }

    const payload = { id: user.id, username: user.username, role: user.role };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, user: payload });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

app.get('/api/bootstrap', requireAuth, async (_req, res) => {
  try {
    const data = await db.getBootstrapData();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/production/import', requireAuth, async (req, res) => {
  try {
    const rows = Array.isArray(req.body?.rows) ? req.body.rows : [];
    const modeLabel = String(req.body?.modeLabel || `Uploaded (${rows.length})`);
    await db.replaceProductionLogs(rows, modeLabel);
    res.json({ ok: true, count: rows.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/rca/meta', requireAuth, async (req, res) => {
  try {
    const { w41h, causes, triage, modeLabel } = req.body || {};
    await db.saveMeta({ w41h, causes, triage, modeLabel });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/rca', requireAuth, async (req, res) => {
  try {
    const item = req.body;
    if (!item || !item.id || !item.issue) return res.status(400).json({ error: 'Invalid RCA payload' });
    await db.upsertRca(item);
    res.json({ ok: true, item });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/rca/:id', requireAuth, async (req, res) => {
  try {
    await db.deleteRca(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/capa', requireAuth, async (req, res) => {
  try {
    const c = req.body;
    if (!c || !c.id || !c.action) return res.status(400).json({ error: 'Invalid CAPA payload' });
    await db.createCapa(c);
    res.json({ ok: true, item: c });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/capa/:id', requireAuth, async (req, res) => {
  try {
    const status = String(req.body?.status || 'Open');
    await db.updateCapaStatus(req.params.id, status);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/capa/:id', requireAuth, async (req, res) => {
  try {
    await db.deleteCapa(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/capa', requireAuth, async (_req, res) => {
  try {
    await db.clearAllCapas();
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/post-improvements', requireAuth, async (req, res) => {
  try {
    const p = req.body;
    if (!p || !p.id) return res.status(400).json({ error: 'Invalid post-improvement payload' });
    await db.createPostImprovement(p);
    res.json({ ok: true, item: p });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/reset', requireAuth, async (_req, res) => {
  try {
    await db.resetAllData();
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =====================================================================
// SECURE STATIC ALLOWLIST
// =====================================================================
app.get('*', (req, res) => {
  const reqPath = decodeURIComponent((req.path || '/'));
  const relPath = (reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '')).replace(/\\/g, '/');

  if (!ALLOWED_EXACT.has(relPath) && !ALLOWED_VENDOR.has(relPath)) {
    return res.status(404).type('text/plain').send('404 Not Found');
  }

  const filePath = path.resolve(ROOT, relPath);
  if (!filePath.startsWith(ROOT + path.sep) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    return res.status(404).type('text/plain').send('404 Not Found');
  }

  if (ALLOWED_VENDOR.has(relPath)) {
    res.setHeader('Cache-Control', 'public, max-age=86400');
  }
  res.sendFile(filePath);
});

if (!process.env.VERCEL) {
  ensureDbReady()
    .then(mode => {
      app.listen(PORT, '0.0.0.0', () => {
        console.log(`IE RCA & CAPA Full-Stack Server running on http://0.0.0.0:${PORT} (DB: ${mode})`);
      });
    })
    .catch(err => {
      console.error('Database initialization failed:', err);
      process.exit(1);
    });
}

module.exports = app;
