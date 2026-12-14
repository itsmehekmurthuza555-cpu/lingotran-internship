// Load test: many players playing at the same time.
// Run the server first, then:  node tools/load-test.js [players] [at the same time] [server address]
// Example:                     node tools/load-test.js 1000 200 http://localhost:3000
// Every player: joins, plays the daily challenge (with a double tap and a double "finish"
// to check rewards are only given once) and plays one map stop.
const PLAYERS = Number(process.argv[2] || 1000);
const AT_ONCE = Number(process.argv[3] || 100);
const BASE = (process.argv[4] || 'http://localhost:3000').replace(/\/$/, '');
const d = new Date();
const DAY = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

const times = [];
const problems = [];
async function call(path, body) {
  const t = Date.now();
  const r = await fetch(BASE + '/api/' + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
  times.push(Date.now() - t);
  const data = await r.json().catch(() => ({}));
  return { status: r.status, data };
}
const pick = q => q.spell ? 'test' : q.options[Math.floor(Math.random() * q.options.length)];

async function onePlayer(n) {
  const p = await call('player', { name: 'Bot' + n, day: DAY });
  if (p.status !== 200) return problems.push('join ' + p.status);
  const id = p.data.id;
  const lang = ['en', 'kn', 'es'][n % 3], g = ['kids', 'teens', 'pros'][n % 3];
  // daily challenge
  let r = await call('daily', { id, day: DAY, lang, g });
  if (r.status !== 200) return problems.push('daily ' + r.status);
  let q = r.data.question;
  for (let i = 0; q; i++) {
    const body = { id, day: DAY, kind: 'daily', i, pick: pick(q), secs: 2 };
    // the first question is sent twice at the same moment, like a double tap
    const [a, b] = await Promise.all([call('answer', body), i === 0 ? call('answer', body) : null]);
    if (i === 0) {
      const ok = [a, b].filter(x => x.status === 200).length, blocked = [a, b].filter(x => x.status === 409).length;
      if (ok !== 1 || blocked !== 1) problems.push('double tap not blocked');
    }
    const good = [a, b].find(x => x && x.status === 200);
    if (!good) return problems.push('answer ' + a.status);
    q = good.data.next;
  }
  const [f1, f2] = await Promise.all([call('finish', { id, day: DAY, kind: 'daily' }), call('finish', { id, day: DAY, kind: 'daily' })]);
  if (f1.status !== 200 || f2.status !== 200) problems.push('finish ' + f1.status + '/' + f2.status);
  if (f1.data.xpAfter !== f2.data.xpAfter) problems.push('bonus given twice');
  // one map stop
  r = await call('stop', { id, lang, g, lvl: 'easy' });
  if (r.status !== 200) return problems.push('stop ' + r.status);
  q = r.data.question;
  for (let i = 0; q; i++) {
    const a = await call('answer', { id, kind: 'stop', i, pick: pick(q), secs: 2 });
    if (a.status !== 200) return problems.push('stop answer ' + a.status);
    q = a.data.next;
  }
  const f = await call('finish', { id, kind: 'stop' });
  if (f.status !== 200) problems.push('stop finish ' + f.status);
  return id;
}

(async () => {
  console.log(`Testing ${PLAYERS} players, ${AT_ONCE} at the same time, on ${BASE}`);
  const start = Date.now(); let next = 0; const ids = [];
  async function worker() { while (next < PLAYERS) { const n = next++; try { const id = await onePlayer(n); if (typeof id === 'string') ids.push(id); } catch (e) { problems.push('network: ' + e.message); } } }
  await Promise.all(Array.from({ length: AT_ONCE }, worker));
  times.sort((a, b) => a - b);
  const q = p => times[Math.min(times.length - 1, Math.floor(times.length * p))];
  console.log(`Done in ${((Date.now() - start) / 1000).toFixed(1)}s: ${ids.length}/${PLAYERS} players finished, ${times.length} requests`);
  console.log(`Response time: middle ${q(.5)} ms, 95% under ${q(.95)} ms, slowest ${times[times.length - 1]} ms`);
  const count = {}; problems.forEach(p => count[p] = (count[p] || 0) + 1);
  console.log(problems.length ? 'PROBLEMS: ' + JSON.stringify(count) : 'No problems: no errors, no double rewards.');
  const h = await call('health'); console.log('Server:', JSON.stringify(h.data));
  require('fs').writeFileSync(require('path').join(__dirname, 'last-load-test-ids.json'), JSON.stringify(ids));
  process.exit(problems.length ? 1 : 0);
})();
