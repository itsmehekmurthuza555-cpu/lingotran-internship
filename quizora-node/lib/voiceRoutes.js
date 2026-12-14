// Voice Translate API, used by the React app in quizora-voice.
// GET /voice, GET /api/voice/health, POST /api/voice/translate, POST /api/voice/speak, GET /api/voice/history
const express = require('express');
const crypto = require('crypto');
const voice = require('./voice');
const makeVoiceStore = require('./voicestore');

const VID = /^[a-f0-9]{24}$/;
// The voice app never sees the game's player id, only an id made from it
const voiceId = gameId => crypto.createHash('sha256').update('quizora-voice:' + gameId).digest('hex').slice(0, 24);

// Only the Vercel app (and local testing) may call this API
function allowedOrigins() {
  return (process.env.ALLOWED_ORIGINS || '')
    .split(',').map(s => s.trim().replace(/\/$/, '')).filter(Boolean)
    .concat(['http://localhost:5173', 'http://127.0.0.1:5173']);
}
function cors(req, res, next) {
  const origin = req.headers.origin;
  if (origin && allowedOrigins().includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Max-Age', '600');
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
}

// Simple limits so nobody can use up the free AI quota
const hits = new Map();   // key -> list of times
function tooMany(key, max, ms) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter(t => now - t < ms);
  if (list.length >= max) { hits.set(key, list); return true; }
  list.push(now); hits.set(key, list);
  return false;
}
setInterval(() => {   // forget old entries every 10 minutes
  const now = Date.now();
  for (const [k, list] of hits) if (!list.some(t => now - t < 86400000)) hits.delete(k);
}, 600000).unref();

module.exports = function voiceRoutes() {
  const router = express.Router();
  let store = makeVoiceStore();
  let ready = store.init().catch(e => {
    // If MongoDB is down the game still works; history goes to memory
    console.error('Voice history database not reachable, using memory instead:', e.message);
    store = makeVoiceStore('');
    return store.init();
  });

  // Quizora's Voice Translate button lands here and is sent on to the React app
  router.get('/voice', (req, res) => {
    const app = (process.env.VOICE_APP_URL || '').replace(/\/$/, '');
    if (!app) return res.status(503).send('Voice Translate is not set up yet (VOICE_APP_URL is missing).');
    const q = new URLSearchParams();
    const gameId = String(req.query.id || '');
    if (/^[a-f0-9]{24}$/.test(gameId)) q.set('vid', voiceId(gameId));
    const lang = String(req.query.lang || '');
    if (voice.LANGS[lang]) q.set('from', lang);
    q.set('back', `${req.protocol}://${req.get('host')}/`);
    res.redirect(302, `${app}/?${q}`);
  });

  router.use('/api/voice', cors);

  router.get('/api/voice/health', async (req, res) => {
    await ready.catch(() => {});
    res.json({ ok: true, engine: voice.engineName(), store: store.kind, langs: Object.keys(voice.LANGS) });
  });

  router.post('/api/voice/translate', express.json({ limit: '3mb' }), async (req, res) => {
    const { vid, from, to, mime } = req.body || {};
    const audio = String((req.body && req.body.audio) || '');
    const type = String(mime || '').split(';')[0].trim().toLowerCase();

    if (!VID.test(vid || '')) return res.status(400).json({ error: 'Unknown player. Reload the page.' });
    if (!voice.LANGS[from] || !voice.LANGS[to]) return res.status(400).json({ error: 'Pick a language to speak and a language to translate to.' });
    if (from === to) return res.status(400).json({ error: 'Pick two different languages.' });
    if (!voice.AUDIO_TYPES.includes(type)) return res.status(400).json({ error: 'This browser recorded audio in a format we can\'t read. Try Chrome.' });
    if (!audio || !/^[A-Za-z0-9+/=]+$/.test(audio)) return res.status(400).json({ error: 'No recording received. Try again.' });
    if (audio.length * 0.75 > voice.MAX_AUDIO_BYTES) return res.status(413).json({ error: 'That recording is too long. Keep it under 15 seconds.' });

    const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
    if (tooMany('m:' + vid, 6, 60000) || tooMany('i:' + ip, 15, 60000)) return res.status(429).json({ error: 'Slow down a little! Try again in a minute.' });
    if (tooMany('d:' + ip, 150, 86400000)) return res.status(429).json({ error: 'You\'ve used Voice Translate a lot today. Come back tomorrow!' });

    try {
      const out = await voice.translate({ audio, mime: type, from, to });
      if (!out.heard) return res.status(422).json({ error: 'I couldn\'t hear any words. Speak a bit louder and closer to the mic.' });
      await ready.catch(() => {});
      store.add({ player: vid, from, to, ...out }).catch(e => console.error('Could not save translation:', e.message));
      res.json({ from, to, ...out, engine: voice.engineName() });
    } catch (e) {
      console.error('Voice translate failed:', e.code || '', e.message);
      if (e.code === 'AI_BUSY') return res.status(503).json({ error: 'The translator is busy right now. Try again in a minute.' });
      if (e.code === 'NO_KEY') return res.status(503).json({ error: 'Voice Translate isn\'t switched on yet.' });
      res.status(502).json({ error: 'Something went wrong while translating. Please try again.' });
    }
  });

  // Read text out loud when the device has no voice for that language
  const spoken = new Map();   // small memory, so the same sentence isn't made twice
  router.post('/api/voice/speak', express.json({ limit: '4kb' }), async (req, res) => {
    const { vid, lang } = req.body || {};
    const text = String((req.body && req.body.text) || '').replace(/\s+/g, ' ').trim();
    if (!VID.test(vid || '')) return res.status(400).json({ error: 'Unknown player. Reload the page.' });
    if (!voice.LANGS[lang]) return res.status(400).json({ error: 'Unknown language.' });
    if (!text || text.length > 400) return res.status(400).json({ error: 'Nothing to read out.' });

    const key = lang + '|' + text;
    if (spoken.has(key)) return res.json(spoken.get(key));
    const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
    if (tooMany('s:' + vid, 8, 60000) || tooMany('si:' + ip, 20, 60000)) return res.status(429).json({ error: 'Slow down a little! Try again in a minute.' });
    if (tooMany('sd:' + ip, 150, 86400000)) return res.status(429).json({ error: 'You\'ve used Hear it a lot today. Come back tomorrow!' });

    try {
      const out = await voice.speak({ text, lang });
      spoken.set(key, out);
      if (spoken.size > 100) spoken.delete(spoken.keys().next().value);   // keep only the latest 100
      res.json(out);
    } catch (e) {
      console.error('Voice speak failed:', e.code || '', e.message);
      if (e.code === 'NO_KEY') return res.status(503).json({ error: 'Reading out loud isn\'t switched on yet.' });
      if (e.code === 'AI_BUSY') return res.status(503).json({ error: 'The voice is busy right now. Try again in a minute.' });
      res.status(502).json({ error: 'Couldn\'t make the sound. Please try again.' });
    }
  });

  router.get('/api/voice/history', async (req, res) => {
    const vid = String(req.query.vid || '');
    if (!VID.test(vid)) return res.status(400).json({ error: 'Unknown player.' });
    try {
      await ready;
      res.json(await store.list(vid, 20));
    } catch (e) {
      console.error('History failed:', e.message);
      res.json([]);
    }
  });

  router.close = async () => { await ready.catch(() => {}); await store.close(); };
  return router;
};

module.exports.voiceId = voiceId;
