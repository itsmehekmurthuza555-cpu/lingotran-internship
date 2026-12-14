// Quizora server (Node.js + Express)
// - Sends the game (public folder) to phones and laptops
// - Saves every player's progress in the database (Postgres on Neon, or a file when testing)
// - Picks words, checks answers and gives XP, so rewards can't be faked or claimed twice
const express = require('express');
const path = require('path');
const makeStore = require('./lib/store');
const game = require('./lib/game');
const voiceRoutes = require('./lib/voiceRoutes');   // Voice Translate (speech -> translation)

const app = express();
const PORT = process.env.PORT || 3000;
const store = makeStore();

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use((req, res, next) => {   // basic browser safety headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});   // Render sits in front of us; this makes https links come out right
// Small JSON for the game; the voice route reads its own (bigger) body because it carries audio
const smallJson = express.json({ limit: '10kb' });
app.use((req, res, next) => req.path === '/api/voice/translate' ? next() : smallJson(req, res, next));
app.use(express.static(path.join(__dirname, 'public'), {
  setHeaders(res, file) {   // big audio/video files can be cached by the phone; the page itself always fresh
    res.setHeader('Cache-Control', /\.(mp3|mp4|jpg|png|svg|js)$/.test(file) && !file.endsWith('app.js') ? 'public, max-age=86400' : 'no-cache');
  }
}));

// ---------- checks for what the phone sends ----------
const ID = /^[a-f0-9]{24}$/;
function bad(res, msg, code = 400) { return res.status(code).json({ error: msg }); }
function pickEnum(v, list) { return list.includes(v) ? v : null; }
function cleanName(v) { return String(v || '').replace(/[^\p{L}\p{N} _.-]/gu, '').trim().slice(0, 16) || 'PLAYER'; }

// Run one change for one player; handles "player not found" and errors in one place
async function forPlayer(req, res, fn) {
  const id = req.body.id || req.query.id;
  if (!ID.test(id || '')) return bad(res, 'Unknown player. Reload the game.', 404);
  try {
    const out = await store.withPlayer(id, (doc, name) => fn(doc, name));
    if (out === null) return bad(res, 'Unknown player. Reload the game.', 404);
    if (out && out.error) return res.status(409).json(out);
    res.json(out);
  } catch (e) {
    console.error(req.path, e);
    bad(res, 'Something went wrong on the server. Please try again.', 500);
  }
}
const day = req => game.checkDay(req.body.day || req.query.day);

// ---------- API ----------
app.get('/api/health', async (req, res) => {
  try { res.json({ ok: true, store: store.kind, players: await store.count(), words: game.wordCount() }); }
  catch (e) { res.status(500).json({ ok: false }); }
});

// New player (the phone keeps the id it gets back)
app.post('/api/player', async (req, res) => {
  try {
    const name = cleanName(req.body.name);
    const { id, doc } = await store.createPlayer(name, game.newDoc);
    res.json({ id, profile: game.profile(doc, name, day(req)) });
  } catch (e) { console.error(e); bad(res, 'Could not create a player. Please try again.', 500); }
});

app.post('/api/me', (req, res) => forPlayer(req, res, (doc, name) => {
  if (req.body.name) doc.name = cleanName(req.body.name);
  return game.profile(doc, doc.name || name, day(req));
}));

app.post('/api/daily', (req, res) => {
  const d = day(req), lang = pickEnum(req.body.lang, game.LANGS), g = pickEnum(req.body.g, game.GROUPS);
  if (!d || !lang || !g) return bad(res, 'Check your phone\'s date and try again.');
  forPlayer(req, res, doc => game.startDaily(doc, d, lang, g));
});

app.post('/api/stop', (req, res) => {
  const lang = pickEnum(req.body.lang, game.LANGS), g = pickEnum(req.body.g, game.GROUPS), lvl = pickEnum(req.body.lvl, game.LEVELS);
  if (!lang || !g || !lvl) return bad(res, 'Unknown stop.');
  forPlayer(req, res, doc => {
    const li = game.LEVELS.indexOf(lvl);
    if (li > 0 && !(doc.stars[lang + '|' + g + '|' + game.LEVELS[li - 1]] >= 1)) return { error: 'Get a star on the stop before this one first.' };
    return game.startStop(doc, lang, g, lvl);
  });
});

app.post('/api/answer', (req, res) => {
  const kind = pickEnum(req.body.kind, ['daily', 'stop']);
  const i = Number.isInteger(req.body.i) ? req.body.i : -1;
  const pick = req.body.pick === null ? null : String(req.body.pick ?? '');
  if (!kind || i < 0) return bad(res, 'Bad answer.');
  forPlayer(req, res, doc => game.answer(doc, kind, i, pick, req.body.secs, day(req)));
});

app.post('/api/resume', (req, res) => {
  const kind = pickEnum(req.body.kind, ['daily', 'stop']);
  if (!kind) return bad(res, 'Bad request.');
  forPlayer(req, res, doc => game.resume(doc, kind, day(req)));
});

app.post('/api/fifty', (req, res) => {
  const kind = pickEnum(req.body.kind, ['daily', 'stop']);
  const i = Number.isInteger(req.body.i) ? req.body.i : -1;
  if (!kind || i < 0) return bad(res, 'Bad request.');
  forPlayer(req, res, doc => game.fifty(doc, kind, i));
});

app.post('/api/finish', (req, res) => {
  const kind = pickEnum(req.body.kind, ['daily', 'stop']);
  const d = day(req);
  if (!kind || (kind === 'daily' && !d)) return bad(res, 'Bad request.');
  forPlayer(req, res, doc => game.finish(doc, kind, d));
});

app.get('/api/wod', (req, res) => {
  const d = day(req), lang = pickEnum(req.query.lang, game.LANGS), g = pickEnum(req.query.g, game.GROUPS);
  if (!d || !lang || !g) return bad(res, 'Bad request.');
  res.json(game.wordOfDay(lang, g, d));
});

app.get('/api/scores', async (req, res) => {
  try { res.json(await store.topScores(10)); }
  catch (e) { console.error(e); res.json([]); }
});

// ---------- Voice Translate ----------
const voiceApi = voiceRoutes();
app.use(voiceApi);

app.use('/api', (req, res) => bad(res, 'Not found', 404));

// Bad or too-big requests get a short message instead of a page full of server details
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status || err.statusCode || 500;
  if (status >= 500) console.error(req.path, err);
  const msg = status === 413 ? 'That request is too big.' : status < 500 ? 'Bad request.' : 'Something went wrong on the server. Please try again.';
  res.status(status).json({ error: msg });
});

// ---------- start ----------
store.init().then(() => {
  const server = app.listen(PORT, () => console.log(`Quizora is running at http://localhost:${PORT} (saving to ${store.kind})`));
  const stop = () => server.close(() => Promise.all([store.close(), voiceApi.close()]).then(() => process.exit(0)));
  process.on('SIGTERM', stop); process.on('SIGINT', stop);
}).catch(e => { console.error('Could not open the database:', e.message); process.exit(1); });
