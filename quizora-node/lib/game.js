// Quizora game rules. The server decides everything (words, right answers, XP),
// so nobody can cheat by changing the page, and rewards are only given once.
const crypto = require('crypto');
const WORDS = require('../data/words.json');

const LANGS = ['en', 'kn', 'es'];
const GROUPS = ['kids', 'teens', 'pros'];
const LEVELS = ['easy', 'medium', 'hard'];
const SETS = 4;
const ROUND_SIZE = 10;      // words in a map stop
const DAILY_SIZE = 5;       // words in the daily challenge
const XP_PER_DAILY_Q = 10;
const DAILY_BONUS = 50;
const XP_PER_STAR = 10;
const XP_PER_LEVEL = 150;

const BADGES = [
  ['first', 'First Clear', 'Finish 1 daily challenge', d => d.clears >= 1],
  ['star', 'Streak Star', '5 days in a row', d => d.streak >= 5],
  ['champ', 'Vocab Champion', '10 days in a row', d => d.streak >= 10],
  ['stars9', 'Star Hunter', 'Get 9 map stars', d => Object.values(d.stars).reduce((a, b) => a + b, 0) >= 9],
  ['words100', 'Word Collector', 'Learn 100 words', d => d.learned >= 100]
];

// ---------- helpers ----------
const rand = n => crypto.randomInt(n);
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const key = (lang, g, lvl) => lang + '|' + g + '|' + lvl;
const levelOf = xp => 1 + Math.floor(xp / XP_PER_LEVEL);
function prevDay(day) { const d = new Date(day + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - 1); return d.toISOString().slice(0, 10); }
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase();

function newDoc(seq) {
  // Players take turns starting on set 1, 2, 3, 4 so friends get different words
  return { startSet: (seq - 1) % SETS, xp: 0, streak: 0, lastDone: null, clears: 0, learned: 0,
    badges: [], stars: {}, seen: {}, setAt: {}, daily: null, round: null };
}

// The day the player sees on their own phone, allowed only if it is close to the real date
function checkDay(day) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day || '')) return null;
  const diff = Math.abs(new Date(day + 'T12:00:00Z') - Date.now()) / 864e5;
  return diff <= 1.6 ? day : null;
}

// Missing a day resets only the streak (XP and badges stay)
function settleStreak(doc, day) {
  if (doc.lastDone && doc.lastDone !== day && doc.lastDone !== prevDay(day)) doc.streak = 0;
}

// ---------- picking words with no repeats ----------
// A player works through their sets in order, starting at their own set.
// Words they have already answered are skipped. When every word of a level
// is done, that level starts fresh.
function pickWords(doc, lang, g, lvl, n) {
  const k = key(lang, g, lvl);
  const sets = WORDS[lang][g][lvl];
  const seen = new Set(doc.seen[k] || []);
  const picked = [];
  for (let pass = 0; pass < 2 && picked.length < n; pass++) {
    for (let step = 0; step < SETS && picked.length < n; step++) {
      const s = (doc.startSet + (doc.setAt[k] || 0) + step) % SETS;
      const fresh = shuffle(sets[s].filter(w => !seen.has(w.k) && !picked.some(p => p.w.k === w.k)));
      for (const w of fresh) { if (picked.length >= n) break; picked.push({ w, set: s }); }
    }
    if (picked.length < n) { seen.clear(); doc.seen[k] = []; doc.setAt[k] = 0; }   // finished everything: start again
  }
  return picked.map(p => ({ k: p.w.k, lvl }));
}
function findWord(lang, g, lvl, k) {
  for (const set of WORDS[lang][g][lvl]) { const w = set.find(x => x.k === k); if (w) return w; }
  return null;
}
function markSeen(doc, lang, g, lvl, k) {
  const id = key(lang, g, lvl);
  doc.seen[id] = doc.seen[id] || [];
  if (!doc.seen[id].includes(k)) doc.seen[id].push(k);
  // move on to the next set once the current one is finished
  const sets = WORDS[lang][g][lvl];
  const cur = (doc.startSet + (doc.setAt[id] || 0)) % SETS;
  if (sets[cur].every(w => doc.seen[id].includes(w.k))) doc.setAt[id] = ((doc.setAt[id] || 0) + 1) % SETS;
}

// Build the 4 answer choices
function makeOptions(lang, g, lvl, w) {
  let wrong = w.wrong && w.wrong.length >= 3 ? w.wrong.slice(0, 3) : null;
  if (!wrong) {
    const pool = [...new Set(WORDS[lang][g][lvl].flat().map(x => x.mean).filter(m => norm(m) !== norm(w.mean)))];
    wrong = shuffle(pool).slice(0, 3);
  }
  return shuffle([w.mean, ...wrong]);
}

// What the phone is allowed to see for a question (never the right answer)
function questionView(lang, g, item, i, total) {
  const w = findWord(lang, g, item.lvl, item.k);
  return { i, total, lvl: item.lvl, spell: !!item.spell,
    prompt: item.spell ? 'Type the word that means' : (w.q || 'What does this mean?'),
    word: item.spell ? w.mean : (w.q ? '' : w.w), hear: w.q ? null : w.w, say: w.say || '',
    options: item.spell ? [] : item.opts };
}
function explainView(lang, g, item) {
  const w = findWord(lang, g, item.lvl, item.k);
  return { word: w.w || w.mean, answer: item.spell ? w.w : w.mean, mean: w.q ? w.q + ' → ' + w.mean : w.mean,
    pos: w.pos || '', ex: w.ex || '', tip: w.tip || '', say: w.say || '', hear: w.w || w.mean, isQ: !!w.q };
}

function newItems(doc, lang, g, lvls) {
  const items = [];
  for (const [lvl, n] of lvls) items.push(...pickWords(doc, lang, g, lvl, n));
  return items.map(it => { const w = findWord(lang, g, it.lvl, it.k); return { ...it, opts: makeOptions(lang, g, it.lvl, w) }; });
}

// ---------- rounds ----------
function startDaily(doc, day, lang, g) {
  settleStreak(doc, day);
  if (!doc.daily || doc.daily.day !== day) {
    const items = newItems(doc, lang, g, [['easy', 2], ['medium', 2], ['hard', 1]]);
    // last question is a spelling question (not for Kannada, which is hard to type)
    if (lang !== 'kn') { const last = items[items.length - 1]; if (!findWord(lang, g, last.lvl, last.k).q) last.spell = true; }
    doc.daily = { day, lang, g, items, answers: [], claimed: [], bonus: false, done: false, result: null };
  }
  return roundView(doc.daily, 'daily');
}
function startStop(doc, lang, g, lvl) {
  const items = newItems(doc, lang, g, [[lvl, ROUND_SIZE]]);
  doc.round = { id: crypto.randomBytes(6).toString('hex'), lang, g, lvl, items, answers: [], done: false };
  return roundView(doc.round, 'stop');
}
function roundView(r, kind) {
  const next = r.answers.length;
  return { kind, fifty: !!r.fifty, lang: r.lang, g: r.g, lvl: r.lvl || null, day: r.day || null, total: r.items.length, done: r.done,
    at: next, answers: r.answers.map(a => ({ ok: a.ok })),
    question: next < r.items.length ? questionView(r.lang, r.g, r.items[next], next, r.items.length) : null };
}

function answer(doc, kind, i, pick, secs, day) {
  const r = kind === 'daily' ? doc.daily : doc.round;
  if (!r || r.done) return { error: 'No round is running. Go back to the map.' };
  if (kind === 'daily' && r.day !== day) return { error: 'A new day started. Go back to the map for today\'s words.' };
  if (i !== r.answers.length) return { error: 'That question was already answered.', at: r.answers.length };
  const item = r.items[i];
  const w = findWord(r.lang, r.g, item.lvl, item.k);
  const timeUp = pick === null;
  const ok = !timeUp && (item.spell ? norm(pick) === norm(w.w) : norm(pick) === norm(w.mean));
  r.answers.push({ ok, pick: timeUp ? null : String(pick).slice(0, 80), secs: Math.max(0, Math.min(60, Number(secs) || 0)) });
  markSeen(doc, r.lang, r.g, item.lvl, item.k);
  if (ok) doc.learned = (doc.learned || 0) + 1;
  let xp = 0;
  if (kind === 'daily' && !r.claimed.includes(i)) { r.claimed.push(i); xp = XP_PER_DAILY_Q; doc.xp += xp; }
  const last = r.answers.length === r.items.length;
  return { ok, timeUp, xp, last, explain: explainView(r.lang, r.g, item),
    next: last ? null : questionView(r.lang, r.g, r.items[i + 1], i + 1, r.items.length) };
}

// Continue the round that is running (used after a lost connection or a double tap)
function resume(doc, kind, day) {
  const r = kind === 'daily' ? doc.daily : doc.round;
  if (!r || (kind === 'daily' && r.day !== day)) return { error: 'No round is running. Go back to the map.' };
  return roundView(r, kind);
}

// 50:50 power-up: once per round, hides 2 wrong answers of the current question
function fifty(doc, kind, i) {
  const r = kind === 'daily' ? doc.daily : doc.round;
  if (!r || r.done || i !== r.answers.length) return { error: 'No question to use 50:50 on.' };
  if (r.fifty) return { error: '50:50 was already used this round.' };
  const item = r.items[i];
  if (item.spell) return { error: '50:50 does not work on spelling questions.' };
  const w = findWord(r.lang, r.g, item.lvl, item.k);
  r.fifty = true;
  return { hide: shuffle(item.opts.filter(o => norm(o) !== norm(w.mean))).slice(0, 2) };
}

const starsFor = (score, total) => { const p = score / total; return p >= .9 ? 3 : p >= .7 ? 2 : p >= .5 ? 1 : 0; };

function finish(doc, kind, day) {
  const r = kind === 'daily' ? doc.daily : doc.round;
  if (!r) return { error: 'No round to finish.' };
  if (kind === 'daily' && r.day !== day && !r.done) return { error: 'That daily challenge was for another day. Today has new words.' };
  if (r.answers.length < r.items.length) return { error: 'Answer every question first.' };
  if (r.done && r.result) return r.result;           // already finished: same result, no extra rewards
  const xpBefore = doc.xp - (kind === 'daily' ? r.claimed.length * XP_PER_DAILY_Q : 0);
  const score = r.answers.filter(a => a.ok).length;
  const stars = starsFor(score, r.items.length);
  const rows = [];
  let title, sub, nextLvl = null;
  if (kind === 'daily') {
    if (!r.bonus) { r.bonus = true; doc.xp += DAILY_BONUS; }
    if (doc.lastDone !== day) { doc.streak = doc.lastDone === prevDay(day) ? doc.streak + 1 : 1; doc.lastDone = day; doc.clears++; }
    rows.push([r.items.length + ' questions × ' + XP_PER_DAILY_Q + ' XP', '+' + r.claimed.length * XP_PER_DAILY_Q], ['All done bonus', '+' + DAILY_BONUS]);
    title = 'Daily clear!'; sub = r.day;
  } else {
    const k = key(r.lang, r.g, r.lvl);
    const old = doc.stars[k] || 0;
    if (stars > old) { doc.stars[k] = stars; doc.xp += (stars - old) * XP_PER_STAR; rows.push(['New stars × ' + XP_PER_STAR + ' XP', '+' + (stars - old) * XP_PER_STAR]); }
    else rows.push(['No new stars this time', '+0']);
    title = stars ? 'Stop cleared!' : 'Almost!';
    const li = LEVELS.indexOf(r.lvl); if (stars && li < 2) nextLvl = LEVELS[li + 1];
  }
  const newBadges = [];
  for (const [id, name, how, test] of BADGES) if (!doc.badges.includes(id) && test(doc)) { doc.badges.push(id); newBadges.push({ id, name, how }); }
  r.done = true;
  r.result = { kind, lang: r.lang, g: r.g, lvl: r.lvl || null, title, sub: sub || '', score, total: r.items.length, stars,
    xpBefore, xpAfter: doc.xp, xpGain: doc.xp - xpBefore, lvBefore: levelOf(xpBefore), lvAfter: levelOf(doc.xp),
    streak: doc.streak, rows, newBadges, nextLvl,
    words: r.items.map((it, i) => ({ ...explainView(r.lang, r.g, it), ok: r.answers[i].ok, pick: r.answers[i].pick, secs: r.answers[i].secs })) };
  return r.result;
}

// What the home screen needs
function profile(doc, name, day) {
  if (day) settleStreak(doc, day);
  const d = doc.daily && doc.daily.day === day ? doc.daily : null;
  return { name, xp: doc.xp, level: levelOf(doc.xp), levelXp: doc.xp % XP_PER_LEVEL, perLevel: XP_PER_LEVEL,
    streak: doc.streak, learned: doc.learned || 0, stars: doc.stars,
    badges: BADGES.map(([id, n, how]) => ({ id, name: n, how, got: doc.badges.includes(id) })),
    daily: d ? { lang: d.lang, g: d.g, at: d.answers.length, total: d.items.length, done: d.done } : null };
}

// Word of the day: the same for everyone on a given day, language and group
function wordOfDay(lang, g, day) {
  const all = WORDS[lang][g].easy.flat().filter(w => !w.q);
  const h = crypto.createHash('sha1').update(day + lang + g).digest().readUInt32BE(0);
  const w = all[h % all.length];
  return { w: w.w, mean: w.mean, say: w.say || '' };
}

function wordCount() {
  let n = 0; for (const L of LANGS) for (const g of GROUPS) for (const l of LEVELS) for (const s of WORDS[L][g][l]) n += s.length;
  return n;
}

module.exports = { LANGS, GROUPS, LEVELS, newDoc, checkDay, startDaily, startStop, answer, fifty, resume, finish, profile, wordOfDay, wordCount };
