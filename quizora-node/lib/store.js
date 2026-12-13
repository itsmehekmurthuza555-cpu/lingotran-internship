// Where player data is saved.
//  - Online (Render): Postgres on Neon. Set DATABASE_URL and the data is kept forever.
//  - On your laptop: if DATABASE_URL is not set, a file (data/players.json) is used.
// Every change to one player happens inside a lock, so two taps at the same time
// can never give double XP or lose data.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const newId = () => crypto.randomBytes(12).toString('hex');

// ---------- POSTGRES ----------
function noSsl(url) {
  if (process.env.DB_SSL === 'off') return true;
  if (process.env.DB_SSL === 'on') return false;
  try { const h = new URL(url).hostname; return h === 'localhost' || h === '127.0.0.1' || !h.includes('.'); } catch (e) { return false; }
}

function postgresStore(url) {
  const { Pool } = require('pg');
  const pool = new Pool({
    connectionString: url,
    // no SSL for a database on the same computer or inside Render's private network (host with no dots)
    ssl: noSsl(url) ? false : { rejectUnauthorized: false },
    max: Number(process.env.DB_POOL || 10),
    connectionTimeoutMillis: 15000,   // Neon can take a moment to wake up
    idleTimeoutMillis: 30000
  });
  pool.on('error', e => console.error('Database pool error:', e.message));

  // Retry once if the database was asleep or the connection dropped
  async function withClient(fn) {
    for (let attempt = 1; ; attempt++) {
      let client;
      try { client = await pool.connect(); return await fn(client); }
      catch (e) {
        const retry = attempt < 3 && /ECONNRESET|terminat|timeout|ETIMEDOUT|57P01|08006|08003/i.test(String(e.code) + e.message);
        if (!retry) throw e;
        await new Promise(r => setTimeout(r, 400 * attempt));
      } finally { if (client) client.release(); }
    }
  }

  return {
    kind: 'postgres',
    async init() {
      await withClient(c => c.query(`
        CREATE SEQUENCE IF NOT EXISTS player_seq;
        CREATE TABLE IF NOT EXISTS players (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          xp INTEGER NOT NULL DEFAULT 0,
          doc JSONB NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
        );
        CREATE INDEX IF NOT EXISTS players_xp ON players (xp DESC);`));
    },
    async createPlayer(name, makeDoc) {
      return withClient(async c => {
        const n = (await c.query("SELECT nextval('player_seq') AS n")).rows[0].n;
        const id = newId();
        const doc = makeDoc(Number(n));
        await c.query('INSERT INTO players (id, name, xp, doc) VALUES ($1,$2,$3,$4)', [id, name, doc.xp, doc]);
        return { id, doc };
      });
    },
    // Load one player, change them, save them: all-or-nothing
    async withPlayer(id, fn) {
      return withClient(async c => {
        await c.query('BEGIN');
        try {
          const r = await c.query('SELECT name, doc FROM players WHERE id=$1 FOR UPDATE', [id]);
          if (!r.rows.length) { await c.query('ROLLBACK'); return null; }
          const doc = r.rows[0].doc;
          const result = await fn(doc, r.rows[0].name);
          await c.query('UPDATE players SET doc=$2, xp=$3, name=$4, updated_at=now() WHERE id=$1', [id, doc, doc.xp | 0, doc.name || r.rows[0].name]);
          await c.query('COMMIT');
          return result;
        } catch (e) { await c.query('ROLLBACK').catch(() => {}); throw e; }
      });
    },
    async topScores(n) {
      return withClient(async c => (await c.query('SELECT name, xp FROM players WHERE xp > 0 ORDER BY xp DESC, created_at ASC LIMIT $1', [n])).rows);
    },
    async count() { return withClient(async c => Number((await c.query('SELECT count(*) AS n FROM players')).rows[0].n)); },
    async close() { await pool.end(); }
  };
}

// ---------- FILE (for testing on a laptop) ----------
function fileStore(file) {
  let data = { seq: 0, players: {} };
  const locks = new Map();
  let saving = null, again = false;

  function save() {           // write to a temp file, then swap, so the file is never half-written
    if (saving) { again = true; return saving; }
    saving = (async () => {
      do {
        again = false;
        const tmp = file + '.tmp';
        await fs.promises.writeFile(tmp, JSON.stringify(data));
        await fs.promises.rename(tmp, file);
      } while (again);
      saving = null;
    })();
    return saving;
  }
  function lock(id, fn) {     // one change at a time per player
    const prev = locks.get(id) || Promise.resolve();
    const next = prev.then(fn, fn);
    locks.set(id, next.catch(() => {}));
    return next;
  }
  return {
    kind: 'file',
    async init() {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      if (fs.existsSync(file)) data = JSON.parse(fs.readFileSync(file, 'utf8'));
    },
    async createPlayer(name, makeDoc) {
      const id = newId();
      const doc = makeDoc(++data.seq);
      data.players[id] = { name, doc, created: Date.now() };
      await save();
      return { id, doc };
    },
    async withPlayer(id, fn) {
      return lock(id, async () => {
        const p = data.players[id];
        if (!p) return null;
        const doc = JSON.parse(JSON.stringify(p.doc));   // work on a copy; keep the old one if something fails
        const result = await fn(doc, p.name);
        p.doc = doc; p.name = doc.name || p.name;
        await save();
        return result;
      });
    },
    async topScores(n) {
      return Object.values(data.players).filter(p => p.doc.xp > 0)
        .sort((a, b) => b.doc.xp - a.doc.xp || a.created - b.created).slice(0, n)
        .map(p => ({ name: p.name, xp: p.doc.xp }));
    },
    async count() { return Object.keys(data.players).length; },
    async close() { if (saving) await saving; }
  };
}

module.exports = function makeStore() {
  const url = process.env.DATABASE_URL;
  return url ? postgresStore(url) : fileStore(path.join(__dirname, '..', 'data', 'players.json'));
};
