const fs = require('fs');
const path = require('path');
const os = require('os');
const bcrypt = require('bcryptjs');
const { Pool } = require('pg');

const ROOT = path.resolve(__dirname, '..');
const LOCAL_DB_PATH = process.env.VERCEL
  ? path.join(os.tmpdir(), 'ie_rca_db.json')
  : path.join(ROOT, 'data', 'db.json');

const DEFAULT_SEED = {
  w41h: {
    what: 'OD_Oversize, Surface_Roughness, Burr_Edge และ Length_Short เกินเป้า 1.20%',
    where: 'MC-03 สูงสุด, MC-04 Drift หลัง 8 พ.ย., ลามไปจุดตรวจ QC & บาร์ LOT-ST41-03',
    when: '1–14 พ.ย. 2026 โดยเฉพาะ Shift B และช่วงท้ายของการเดินเครื่องต่อเนื่อง',
    who: 'Operator Shift A/B, Setup/PM Tech, QC Inspector, Material Handler, IE',
    howMuch: 'Scrap Rate สูงกว่า 1.20% พร้อม Downtime สะสมจาก Sensor_Alarm และ Tool Change'
  },
  causes: {
    Man: [
      'พนักงานกะ B ส่งมอบค่า Tool Offset ไม่ครบตอนเปลี่ยนกะ',
      'ความถี่ในการสุ่มวัดชิ้นงาน (Sampling) ไม่สม่ำเสมอ',
      'พนักงานใหม่ยังขาดความชำนาญในการตั้งศูนย์ชิ้นงาน'
    ],
    Machine: [
      'อุณหภูมิน้ำหล่อเย็น (Coolant) ของ MC-03 สูงกว่า 27°C',
      'MC-04 เกิด Drift ช่วงวันที่ 8–14 พ.ย.',
      'เกิด Sensor_Alarm บ่อยระหว่างเดินเครื่องต่อเนื่อง'
    ],
    Material: [
      'LOT-ST41-03 พบ Burr_Edge และ Length_Short สูงผิดปกติ',
      'ยังไม่มีการสุ่มตรวจ Hardness ก่อนปล่อยเข้าไลน์'
    ],
    Method: [
      'เกณฑ์การเปลี่ยน Insert ไม่เป็นมาตรฐานเดียวกันระหว่างกะ',
      'WI บนหน้าเครื่องบางจุดยังไม่มีเกณฑ์หยุดเครื่อง (Stop Criteria)'
    ],
    Measurement: [
      'ยังไม่มีผลยืนยัน Gage R&R ของ Micrometer ประจำเครื่อง',
      'จุด Zero-point Calibration ไม่ได้บันทึกตอนเริ่มกะ'
    ],
    Environment: [
      'อุณหภูมิแวดล้อมหน้าเครื่องและระบบระบายอากาศรอบ Chiller',
      'ฝุ่นผงเหล็กสะสมบริเวณคอยล์ระบายความร้อน'
    ]
  },
  triage: [false, false, false, false],
  modeLabel: 'Baseline 14d',
  rca: [
    {
      id: 'r-1',
      issue: 'MC-03 OD_Oversize & Surface_Roughness',
      factor: 'Machine',
      status: 'Pending',
      verifiedBy: 'IE Engineer',
      verifiedAt: '-',
      evidence: 'Log 2026-11-12 Coolant 29.9°C, WI-CNC-03 Rev.2',
      w1: 'ขนาด OD โตเกิน USL และผิวหยาบ',
      w2: 'เกิด Thermal Drift ระหว่างเดินเครื่อง',
      w3: 'อุณหภูมิน้ำหล่อเย็นสูงเกิน 27°C',
      w4: 'Chiller ระบายความร้อนไม่ทัน',
      w5: 'สมมติฐาน: ไส้กรอง/คอยล์ Chiller อุดตัน (ต้องตรวจ PM Log)',
      sentToCapa: null
    }
  ],
  capa: [
    { id: 'CAPA-01', type: 'Containment', wiRev: 'WI-CNC-03 Rev.2', action: 'คัดแยกชิ้นงาน MC-03 ที่ Coolant > 27°C และตรวจ 100%', owner: 'QC Team', due: '2026-11-16', status: 'In Progress' },
    { id: 'CAPA-02', type: 'Corrective', wiRev: 'WI-CNC-03 Rev.3', action: 'ล้างแผงคอยล์ร้อน Chiller เปลี่ยนไส้กรอง และตั้ง Alarm เตือน 26.5°C', owner: 'PM Eng.', due: '2026-11-20', status: 'Open' },
    { id: 'CAPA-03', type: 'Preventive', wiRev: 'WI-LOT-ST41 Rev.2', action: 'เพิ่ม Shift Handover Checklist และ Incoming Bar Sampling มาตรฐาน', owner: 'IE / QA', due: '2026-11-24', status: 'Pending Verify' }
  ]
};

let pool = null;
let dbMode = 'local-json';

function readLocalDb() {
  if (!fs.existsSync(LOCAL_DB_PATH)) {
    fs.mkdirSync(path.dirname(LOCAL_DB_PATH), { recursive: true });
    const passHash = bcrypt.hashSync('1234', 10);
    const initial = {
      users: [
        { id: 1, username: 'ie_engineer', password_hash: passHash, role: 'IE Engineer' },
        { id: 2, username: 'qa_inspector', password_hash: passHash, role: 'QA Inspector' },
        { id: 3, username: 'supervisor', password_hash: passHash, role: 'Production Supervisor' }
      ],
      production_logs: [],
      rca: JSON.parse(JSON.stringify(DEFAULT_SEED.rca)),
      capa: JSON.parse(JSON.stringify(DEFAULT_SEED.capa)),
      post: [],
      meta: {
        w41h: JSON.parse(JSON.stringify(DEFAULT_SEED.w41h)),
        causes: JSON.parse(JSON.stringify(DEFAULT_SEED.causes)),
        triage: [...DEFAULT_SEED.triage],
        modeLabel: DEFAULT_SEED.modeLabel
      }
    };
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  return JSON.parse(fs.readFileSync(LOCAL_DB_PATH, 'utf8'));
}

function writeLocalDb(data) {
  fs.mkdirSync(path.dirname(LOCAL_DB_PATH), { recursive: true });
  fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

async function initDb() {
  if (process.env.DATABASE_URL) {
    const isLocalPg = process.env.DATABASE_URL.includes('localhost') || process.env.DATABASE_URL.includes('127.0.0.1');
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: isLocalPg ? false : { rejectUnauthorized: false }
    });

    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS production_logs (
        id SERIAL PRIMARY KEY,
        date TEXT NOT NULL,
        machine TEXT NOT NULL,
        shift TEXT NOT NULL,
        lot TEXT NOT NULL,
        actual INTEGER NOT NULL,
        scrap INTEGER NOT NULL,
        defect TEXT NOT NULL,
        defect_breakdown JSONB,
        coolant REAL NOT NULL,
        dt INTEGER NOT NULL,
        wi TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS rca_records (
        id TEXT PRIMARY KEY,
        issue TEXT NOT NULL,
        factor TEXT NOT NULL,
        status TEXT NOT NULL,
        verified_by TEXT,
        verified_at TEXT,
        evidence TEXT,
        w1 TEXT,
        w2 TEXT,
        w3 TEXT,
        w4 TEXT,
        w5 TEXT,
        sent_to_capa TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS capa_actions (
        id TEXT PRIMARY KEY,
        type TEXT NOT NULL,
        wi_rev TEXT,
        action TEXT NOT NULL,
        owner TEXT NOT NULL,
        due TEXT,
        status TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS post_improvements (
        id TEXT PRIMARY KEY,
        capa_id TEXT,
        start_date TEXT,
        end_date TEXT,
        machine TEXT,
        actual INTEGER NOT NULL,
        scrap INTEGER NOT NULL,
        dt INTEGER NOT NULL,
        post_rate REAL NOT NULL,
        delta_pp REAL NOT NULL,
        gate_ok BOOLEAN NOT NULL,
        signoff TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS app_meta (
        key TEXT PRIMARY KEY,
        value JSONB NOT NULL,
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    // Seed default users if empty
    const uCount = await pool.query('SELECT COUNT(*)::int AS cnt FROM users');
    if (uCount.rows[0].cnt === 0) {
      const hash = await bcrypt.hash('1234', 10);
      await pool.query(
        'INSERT INTO users (username, password_hash, role) VALUES ($1,$2,$3),($4,$5,$6),($7,$8,$9)',
        ['ie_engineer', hash, 'IE Engineer', 'qa_inspector', hash, 'QA Inspector', 'supervisor', hash, 'Production Supervisor']
      );
    }

    // Seed default meta/rca/capa if empty
    const mCount = await pool.query('SELECT COUNT(*)::int AS cnt FROM app_meta');
    if (mCount.rows[0].cnt === 0) {
      for (const [k, v] of Object.entries({ w41h: DEFAULT_SEED.w41h, causes: DEFAULT_SEED.causes, triage: DEFAULT_SEED.triage, modeLabel: DEFAULT_SEED.modeLabel })) {
        await pool.query('INSERT INTO app_meta (key, value) VALUES ($1, $2::jsonb) ON CONFLICT (key) DO NOTHING', [k, JSON.stringify(v)]);
      }
      for (const r of DEFAULT_SEED.rca) {
        await pool.query(
          'INSERT INTO rca_records (id, issue, factor, status, verified_by, verified_at, evidence, w1, w2, w3, w4, w5, sent_to_capa) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) ON CONFLICT (id) DO NOTHING',
          [r.id, r.issue, r.factor, r.status, r.verifiedBy, r.verifiedAt, r.evidence, r.w1, r.w2, r.w3, r.w4, r.w5, r.sentToCapa]
        );
      }
      for (const c of DEFAULT_SEED.capa) {
        await pool.query(
          'INSERT INTO capa_actions (id, type, wi_rev, action, owner, due, status) VALUES ($1,$2,$3,$4,$5,$6,$7) ON CONFLICT (id) DO NOTHING',
          [c.id, c.type, c.wiRev, c.action, c.owner, c.due, c.status]
        );
      }
    }

    dbMode = 'postgres';
  } else {
    readLocalDb();
    dbMode = 'local-json';
  }
  return dbMode;
}

function getDbMode() {
  return dbMode;
}

async function findUser(username) {
  if (dbMode === 'postgres') {
    const r = await pool.query('SELECT id, username, password_hash, role FROM users WHERE username = $1', [username]);
    return r.rows[0] || null;
  }
  const db = readLocalDb();
  return db.users.find(u => u.username === username) || null;
}

async function getBootstrapData() {
  if (dbMode === 'postgres') {
    const [logsRes, rcaRes, capaRes, postRes, metaRes] = await Promise.all([
      pool.query('SELECT date, machine, shift, lot, actual, scrap, defect, defect_breakdown AS "defectBreakdown", coolant, dt, wi FROM production_logs ORDER BY id ASC'),
      pool.query('SELECT id, issue, factor, status, verified_by AS "verifiedBy", verified_at AS "verifiedAt", evidence, w1, w2, w3, w4, w5, sent_to_capa AS "sentToCapa" FROM rca_records ORDER BY created_at DESC'),
      pool.query('SELECT id, type, wi_rev AS "wiRev", action, owner, due, status FROM capa_actions ORDER BY created_at DESC'),
      pool.query('SELECT id, capa_id AS "capaId", start_date AS start, end_date AS "end", machine, actual, scrap, dt, post_rate AS "postRate", delta_pp AS "deltaPp", gate_ok AS "gateOk", signoff FROM post_improvements ORDER BY created_at DESC'),
      pool.query('SELECT key, value FROM app_meta')
    ]);
    const meta = {};
    metaRes.rows.forEach(r => { meta[r.key] = r.value; });
    return {
      dataset: logsRes.rows,
      rca: rcaRes.rows,
      capa: capaRes.rows,
      post: postRes.rows,
      w41h: meta.w41h || DEFAULT_SEED.w41h,
      causes: meta.causes || DEFAULT_SEED.causes,
      triage: meta.triage || DEFAULT_SEED.triage,
      modeLabel: meta.modeLabel || DEFAULT_SEED.modeLabel
    };
  }
  const db = readLocalDb();
  return {
    dataset: db.production_logs,
    rca: db.rca,
    capa: db.capa,
    post: db.post,
    w41h: db.meta.w41h,
    causes: db.meta.causes,
    triage: db.meta.triage,
    modeLabel: db.meta.modeLabel
  };
}

async function replaceProductionLogs(rows, modeLabel) {
  if (dbMode === 'postgres') {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query('DELETE FROM production_logs');
      for (const r of rows) {
        await client.query(
          'INSERT INTO production_logs (date, machine, shift, lot, actual, scrap, defect, defect_breakdown, coolant, dt, wi) VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,$10,$11)',
          [r.date, r.machine, r.shift, r.lot, r.actual, r.scrap, r.defect, r.defectBreakdown ? JSON.stringify(r.defectBreakdown) : null, r.coolant, r.dt, r.wi]
        );
      }
      await client.query(
        'INSERT INTO app_meta (key, value) VALUES ($1, $2::jsonb) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()',
        ['modeLabel', JSON.stringify(modeLabel)]
      );
      await client.query('COMMIT');
    } catch (e) {
      await client.query('ROLLBACK');
      throw e;
    } finally {
      client.release();
    }
    return;
  }
  const db = readLocalDb();
  db.production_logs = rows;
  db.meta.modeLabel = modeLabel;
  writeLocalDb(db);
}

async function saveMeta(patch) {
  if (dbMode === 'postgres') {
    for (const [k, v] of Object.entries(patch)) {
      if (v === undefined) continue;
      await pool.query(
        'INSERT INTO app_meta (key, value) VALUES ($1, $2::jsonb) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()',
        [k, JSON.stringify(v)]
      );
    }
    return;
  }
  const db = readLocalDb();
  Object.entries(patch).forEach(([k, v]) => {
    if (v !== undefined) db.meta[k] = v;
  });
  writeLocalDb(db);
}

async function upsertRca(r) {
  if (dbMode === 'postgres') {
    await pool.query(
      `INSERT INTO rca_records (id, issue, factor, status, verified_by, verified_at, evidence, w1, w2, w3, w4, w5, sent_to_capa)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
       ON CONFLICT (id) DO UPDATE SET
         issue=EXCLUDED.issue, factor=EXCLUDED.factor, status=EXCLUDED.status,
         verified_by=EXCLUDED.verified_by, verified_at=EXCLUDED.verified_at,
         evidence=EXCLUDED.evidence, w1=EXCLUDED.w1, w2=EXCLUDED.w2, w3=EXCLUDED.w3,
         w4=EXCLUDED.w4, w5=EXCLUDED.w5, sent_to_capa=COALESCE(EXCLUDED.sent_to_capa, rca_records.sent_to_capa)`,
      [r.id, r.issue, r.factor, r.status, r.verifiedBy, r.verifiedAt, r.evidence, r.w1 || '', r.w2 || '', r.w3 || '', r.w4 || '', r.w5 || '', r.sentToCapa || null]
    );
    return;
  }
  const db = readLocalDb();
  const idx = db.rca.findIndex(x => x.id === r.id);
  if (idx >= 0) db.rca[idx] = { ...db.rca[idx], ...r };
  else db.rca.unshift(r);
  writeLocalDb(db);
}

async function deleteRca(id) {
  if (dbMode === 'postgres') {
    await pool.query('DELETE FROM rca_records WHERE id = $1', [id]);
    return;
  }
  const db = readLocalDb();
  db.rca = db.rca.filter(x => x.id !== id);
  writeLocalDb(db);
}

async function createCapa(c) {
  if (dbMode === 'postgres') {
    await pool.query(
      'INSERT INTO capa_actions (id, type, wi_rev, action, owner, due, status) VALUES ($1,$2,$3,$4,$5,$6,$7) ON CONFLICT (id) DO UPDATE SET type=EXCLUDED.type, wi_rev=EXCLUDED.wi_rev, action=EXCLUDED.action, owner=EXCLUDED.owner, due=EXCLUDED.due, status=EXCLUDED.status',
      [c.id, c.type, c.wiRev, c.action, c.owner, c.due, c.status]
    );
    return;
  }
  const db = readLocalDb();
  db.capa.unshift(c);
  writeLocalDb(db);
}

async function updateCapaStatus(id, status) {
  if (status === 'Closed') {
    await deleteCapa(id);
    return;
  }
  if (dbMode === 'postgres') {
    await pool.query('UPDATE capa_actions SET status = $1 WHERE id = $2', [status, id]);
    return;
  }
  const db = readLocalDb();
  db.capa = db.capa.map(c => c.id === id ? { ...c, status } : c);
  writeLocalDb(db);
}

async function deleteCapa(id) {
  if (dbMode === 'postgres') {
    await pool.query('DELETE FROM capa_actions WHERE id = $1', [id]);
    return;
  }
  const db = readLocalDb();
  db.capa = db.capa.filter(c => c.id !== id);
  writeLocalDb(db);
}

async function clearAllCapas() {
  if (dbMode === 'postgres') {
    await pool.query('DELETE FROM capa_actions');
    return;
  }
  const db = readLocalDb();
  db.capa = [];
  writeLocalDb(db);
}

async function createPostImprovement(p) {
  if (dbMode === 'postgres') {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(
        'INSERT INTO post_improvements (id, capa_id, start_date, end_date, machine, actual, scrap, dt, post_rate, delta_pp, gate_ok, signoff) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)',
        [p.id, p.capaId, p.start, p.end, p.machine, p.actual, p.scrap, p.dt, p.postRate, p.deltaPp, p.gateOk, p.signoff]
      );
      if (p.gateOk && p.capaId && p.capaId !== 'CAPA-MANUAL') {
        await client.query('DELETE FROM capa_actions WHERE id = $1', [p.capaId]);
      }
      await client.query('COMMIT');
    } catch (e) {
      await client.query('ROLLBACK');
      throw e;
    } finally {
      client.release();
    }
    return;
  }
  const db = readLocalDb();
  db.post.unshift(p);
  if (p.gateOk && p.capaId && p.capaId !== 'CAPA-MANUAL') {
    db.capa = db.capa.filter(c => c.id !== p.capaId);
  }
  writeLocalDb(db);
}

async function resetAllData() {
  if (dbMode === 'postgres') {
    await pool.query('DELETE FROM production_logs; DELETE FROM rca_records; DELETE FROM capa_actions; DELETE FROM post_improvements; DELETE FROM app_meta;');
    for (const [k, v] of Object.entries({ w41h: DEFAULT_SEED.w41h, causes: DEFAULT_SEED.causes, triage: DEFAULT_SEED.triage, modeLabel: DEFAULT_SEED.modeLabel })) {
      await pool.query('INSERT INTO app_meta (key, value) VALUES ($1, $2::jsonb)', [k, JSON.stringify(v)]);
    }
    for (const r of DEFAULT_SEED.rca) {
      await pool.query(
        'INSERT INTO rca_records (id, issue, factor, status, verified_by, verified_at, evidence, w1, w2, w3, w4, w5, sent_to_capa) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)',
        [r.id, r.issue, r.factor, r.status, r.verifiedBy, r.verifiedAt, r.evidence, r.w1, r.w2, r.w3, r.w4, r.w5, r.sentToCapa]
      );
    }
    for (const c of DEFAULT_SEED.capa) {
      await pool.query(
        'INSERT INTO capa_actions (id, type, wi_rev, action, owner, due, status) VALUES ($1,$2,$3,$4,$5,$6,$7)',
        [c.id, c.type, c.wiRev, c.action, c.owner, c.due, c.status]
      );
    }
    return;
  }
  const db = readLocalDb();
  db.production_logs = [];
  db.rca = JSON.parse(JSON.stringify(DEFAULT_SEED.rca));
  db.capa = JSON.parse(JSON.stringify(DEFAULT_SEED.capa));
  db.post = [];
  db.meta = {
    w41h: JSON.parse(JSON.stringify(DEFAULT_SEED.w41h)),
    causes: JSON.parse(JSON.stringify(DEFAULT_SEED.causes)),
    triage: [...DEFAULT_SEED.triage],
    modeLabel: DEFAULT_SEED.modeLabel
  };
  writeLocalDb(db);
}

module.exports = {
  initDb,
  getDbMode,
  findUser,
  getBootstrapData,
  replaceProductionLogs,
  saveMeta,
  upsertRca,
  deleteRca,
  createCapa,
  updateCapaStatus,
  deleteCapa,
  clearAllCapas,
  createPostImprovement,
  resetAllData
};
