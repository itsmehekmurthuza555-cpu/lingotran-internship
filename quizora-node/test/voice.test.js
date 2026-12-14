// Run with: npm test   (uses sample answers, no keys or database needed)
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { spawn } = require('node:child_process');
const path = require('node:path');
const { voiceId } = require('../lib/voiceRoutes');
const { pcmToWav, readJson } = require('../lib/voice');

const PORT = 3456;
const BASE = `http://localhost:${PORT}`;
const VID = voiceId('0123456789abcdef01234567');
let server;

before(async () => {
  const env = { ...process.env, PORT, VOICE_ENGINE: 'mock', ALLOWED_ORIGINS: 'https://example.vercel.app', VOICE_APP_URL: 'https://example.vercel.app' };
  delete env.MONGODB_URI; delete env.GEMINI_API_KEY; delete env.DATABASE_URL;
  server = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], { env, stdio: 'ignore' });
  for (let i = 0; i < 50; i++) {
    try { if ((await fetch(BASE + '/api/voice/health')).ok) return; } catch (e) { /* not up yet */ }
    await new Promise(r => setTimeout(r, 100));
  }
  throw new Error('server did not start');
});
after(() => server.kill());

const post = (p, body) => fetch(BASE + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
const audio = Buffer.alloc(3000, 7).toString('base64');

test('health says mock engine', async () => {
  const r = await (await fetch(BASE + '/api/voice/health')).json();
  assert.equal(r.engine, 'mock');
});

test('translate returns words and saves history', async () => {
  const r = await post('/api/voice/translate', { vid: VID, from: 'kn', to: 'en', mime: 'audio/webm;codecs=opus', audio });
  assert.equal(r.status, 200);
  const out = await r.json();
  assert.ok(out.heard && out.translation);
  const hist = await (await fetch(`${BASE}/api/voice/history?vid=${VID}`)).json();
  assert.ok(hist.length >= 1);
});

test('bad input gets a clear error', async () => {
  assert.equal((await post('/api/voice/translate', { vid: VID, from: 'kn', to: 'kn', mime: 'audio/webm', audio })).status, 400);
  assert.equal((await post('/api/voice/translate', { vid: 'nope', from: 'kn', to: 'en', mime: 'audio/webm', audio })).status, 400);
  assert.equal((await post('/api/voice/translate', { vid: VID, from: 'kn', to: 'en', mime: 'video/mp4', audio })).status, 400);
});

test('broken JSON does not show server details', async () => {
  const r = await fetch(BASE + '/api/player', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{bad' });
  assert.equal(r.status, 400);
  assert.deepEqual(await r.json(), { error: 'Bad request.' });
});

test('only the Vercel app is allowed by CORS', async () => {
  const ok = await fetch(BASE + '/api/voice/translate', { method: 'OPTIONS', headers: { Origin: 'https://example.vercel.app' } });
  const bad = await fetch(BASE + '/api/voice/translate', { method: 'OPTIONS', headers: { Origin: 'https://evil.example' } });
  assert.equal(ok.headers.get('access-control-allow-origin'), 'https://example.vercel.app');
  assert.equal(bad.headers.get('access-control-allow-origin'), null);
});

test('/voice sends players to the app without the game id', async () => {
  const r = await fetch(BASE + '/voice?id=0123456789abcdef01234567&lang=es', { redirect: 'manual' });
  assert.equal(r.status, 302);
  const to = r.headers.get('location');
  assert.ok(to.startsWith('https://example.vercel.app/?vid=' + VID));
  assert.ok(!to.includes('0123456789abcdef01234567'));
});

test('pcmToWav makes a valid WAV header', () => {
  const wav = pcmToWav(Buffer.alloc(100), 24000);
  assert.equal(wav.slice(0, 4).toString(), 'RIFF');
  assert.equal(wav.readUInt32LE(24), 24000);
  assert.equal(wav.length, 144);
});

test('readJson handles AI replies wrapped in ``` marks', () => {
  assert.deepEqual(readJson('```json\n{"heard":"hi"}\n```'), { heard: 'hi' });
});
