// Quizora game (runs in the browser). Talks to the server for words, answers, XP and saving.
(function () {
'use strict';
const LANG = { en: 'English', kn: 'Kannada', es: 'Spanish' }, VOICE = { en: 'en-US', kn: 'kn-IN', es: 'es-ES' };
const GR = { kids: 'Kids land', teens: 'Teens town', pros: 'Pros peak' };
const GN = { kids: 'Kids', teens: 'Teens', pros: 'Pros' };
const LV = ['easy', 'medium', 'hard'], LVN = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
const ZC = { kids: { zb: '#2B0B3D', zc: '#5A1A6B', zs: '#C68DEB', zi: '#FAF5FF', zh: '#E5C7F6' }, teens: { zb: '#2B1D00', zc: '#4A3200', zs: '#B78400', zi: '#FFF3C2', zh: '#F5D76A' }, pros: { zb: '#0F1F17', zc: '#1E3A2E', zs: '#6B7F67', zi: '#C7CBB8', zh: '#C7CBB8' } };
const XP_LV = 150;

const SV=(p,ex='')=>`<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" style="vertical-align:-.14em;${ex}">${p}</svg>`;
const I={
star:f=>SV(`<path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" fill="${f?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`),
check:SV('<path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'),
cross:SV('<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>'),
lock:SV('<rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.5"/>'),
sound:SV('<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18.5 6a8 8 0 0 1 0 12" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/>'),
pause:SV('<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/>'),
diamond:SV('<path d="M12 2l8 10-8 10-8-10z" fill="currentColor"/>'),
crown:SV('<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="currentColor"/>'),
spark:SV('<path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="currentColor"/>')};

const ZSUB={kids:'Easy, fun words',teens:'School and daily words',pros:'Advanced words'};
const SCENE={
kids:`<svg class="scene" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="400" height="400" fill="#2B0B3D"/>
${[[40,60],[120,30],[300,50],[350,110],[210,80],[80,140],[260,20]].map(([x,y],i)=>`<circle class="tw" style="animation-delay:${i*.3}s" cx="${x}" cy="${y}" r="3" fill="#E5C7F6"/>`).join('')}
<g class="fl"><ellipse cx="330" cy="150" rx="22" ry="27" fill="#C68DEB" stroke="#FAF5FF" stroke-width="3"/><path d="M330 177 q-6 20 4 40" stroke="#FAF5FF" stroke-width="2" fill="none"/></g>
<g class="fl" style="animation-delay:1s"><ellipse cx="290" cy="185" rx="17" ry="21" fill="#E5C7F6" stroke="#FAF5FF" stroke-width="3"/><path d="M290 206 q5 18 -3 32" stroke="#FAF5FF" stroke-width="2" fill="none"/></g>
<path d="M0 300 Q100 230 200 290 T400 270 V400 H0Z" fill="#5A1A6B" stroke="#FAF5FF" stroke-width="3"/>
<path d="M0 350 Q120 300 240 345 T400 330 V400 H0Z" fill="#8B2FAE" stroke="#FAF5FF" stroke-width="3"/>
<g transform="translate(60 250)"><rect x="-3" y="0" width="6" height="60" fill="#FAF5FF"/><circle r="22" fill="#C68DEB" stroke="#FAF5FF" stroke-width="3"/><path d="M-12 0 a12 12 0 1 1 12 12" stroke="#2B0B3D" stroke-width="4" fill="none"/></g>
</svg>`,
teens:`<svg class="scene" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="400" height="400" fill="#2B1D00"/>
<circle cx="320" cy="90" r="34" fill="#F5D76A" stroke="#FFF3C2" stroke-width="3"/><circle cx="334" cy="80" r="30" fill="#2B1D00"/>
<g class="dr"><ellipse cx="60" cy="130" rx="40" ry="10" fill="#4A3200"/></g>
${[[0,250,60,150],[62,200,50,200],[114,280,44,120],[160,170,64,230],[226,240,50,160],[278,210,58,190],[338,260,62,140]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#4A3200" stroke="#FFF3C2" stroke-width="3"/>`+Array.from({length:Math.floor(h/32)},(_,r)=>[0,1].map(c=>`<rect class="${(r+c+x)%3?'':'tw'}" style="animation-delay:${(r+c)*.4}s" x="${x+10+c*(w/2-4)}" y="${y+12+r*32}" width="${w/2-16}" height="12" fill="${(r*2+c+x)%4?'#F5D76A':'#7A5200'}"/>`).join('')).join('')).join('')}
<rect y="380" width="400" height="20" fill="#7A5200" stroke="#FFF3C2" stroke-width="3"/>
</svg>`,
pros:`<svg class="scene" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="400" height="400" fill="#0F1F17"/>
${[[50,50],[150,90],[240,40],[350,70],[300,130],[90,120]].map(([x,y],i)=>`<circle class="tw" style="animation-delay:${i*.35}s" cx="${x}" cy="${y}" r="2.5" fill="#C7CBB8"/>`).join('')}
<g class="dr" style="animation-duration:24s"><ellipse cx="40" cy="170" rx="50" ry="12" fill="#3D4337"/></g>
<path d="M-20 400 L120 190 L260 400Z" fill="#1E3A2E" stroke="#C7CBB8" stroke-width="3"/>
<path d="M120 400 L270 120 L420 400Z" fill="#3E5A3F" stroke="#C7CBB8" stroke-width="3"/>
<path d="M240 176 L270 120 L300 176 L285 166 L270 180 L255 166Z" fill="#C7CBB8"/>
<path d="M95 228 L120 190 L145 228 L132 220 L120 232 L108 220Z" fill="#C7CBB8"/>
<line x1="270" y1="120" x2="270" y2="80" stroke="#C7CBB8" stroke-width="3"/><path class="fl" d="M270 80 L300 90 L270 100Z" fill="#6B7F67" stroke="#C7CBB8" stroke-width="2"/>
<path d="M0 360 Q200 330 400 365 V400 H0Z" fill="#3D4337" stroke="#C7CBB8" stroke-width="3"/>
</svg>`};


const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- settings kept on this phone/laptop (progress itself is on the server) ----------
const KEY = 'quizora-v2';
let st = { id: null, name: '', lang: 'en', dg: 'kids', zone: null, sound: true };
try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
let P = null;   // profile from the server

const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => ymd(new Date());
function nice(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }); }

// ---------- talking to the server ----------
let slowTimer = null, pending = 0;
function loading(on, text) {
  pending = Math.max(0, pending + (on ? 1 : -1));
  if (pending === 0) { clearTimeout(slowTimer); slowTimer = null; $('loader').classList.add('hidden'); return; }
  // only show the spinner if the server is slow (for example waking up)
  if (!slowTimer) slowTimer = setTimeout(() => { $('loaderText').textContent = text || 'Waking up the server… this can take up to a minute the first time.'; $('loader').classList.remove('hidden'); }, 700);
}
let retryFn = null;
function toast(msg, retry) {
  $('toastText').textContent = msg; retryFn = retry || null;
  $('toastBtn').classList.toggle('hidden', !retry);
  $('toast').classList.remove('hidden');
  if (!retry) setTimeout(() => $('toast').classList.add('hidden'), 3500);
}
$('toastBtn').onclick = () => { $('toast').classList.add('hidden'); if (retryFn) retryFn(); };
async function api(path, body, opts = {}) {
  loading(true);
  try {
    for (let attempt = 1; ; attempt++) {
      try {
        const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 70000);
        const r = await fetch('/api/' + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctrl.signal } : { signal: ctrl.signal });
        clearTimeout(t);
        const data = await r.json().catch(() => ({}));
        if (r.status === 404 && /Unknown player/.test(data.error || '') && !opts.noRecover) { await newPlayer(); if (body && body.id) body.id = st.id; continue; }
        if (!r.ok) { const e = new Error(data.error || 'Server error'); e.status = r.status; e.data = data; throw e; }
        return data;
      } catch (e) {
        if (e.status || attempt >= 3) throw e;           // real answer from the server, or tried enough
        await new Promise(res => setTimeout(res, 800 * attempt));
      }
    }
  } finally { loading(false); }
}
async function newPlayer() {
  const r = await api('player', { name: st.name, day: today() }, { noRecover: true });
  st.id = r.id; save(); P = r.profile;
}
async function refresh() {
  if (!st.id) await newPlayer();
  else P = await api('me', { id: st.id, day: today(), name: st.name || undefined });
}
function failed(e, retry) { console.error(e); toast(e.status ? e.message : 'No connection. Check your internet.', retry); }

let ac=null;
function tone(seq,wave){ac=ac||new (window.AudioContext||window.webkitAudioContext)();let t=ac.currentTime;
 for(const [f,dur,f2] of seq){const o=ac.createOscillator(),g=ac.createGain();o.type=wave||'triangle';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur+.02);t+=dur*.85}}
const SAY={ok:['Yay! That\'s correct!','Woohoo, you got it!','Nice one, that\'s right!','Awesome, correct!'],bad:['Oh no! That\'s wrong.','Oops, not quite!','Uh oh, that\'s not it.','Oh no, nice try though!']};
function cheer(type){if(!st.sound||!('speechSynthesis' in window))return;
 const v=speechSynthesis.getVoices().find(v=>/en(-|_)(US|GB|IN)/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/^en/i.test(v.lang));
 const u=new SpeechSynthesisUtterance(SAY[type][Math.floor(Math.random()*SAY[type].length)]);u.lang='en-US';if(v)u.voice=v;
 u.pitch=type==='ok'?1.4:.8;u.rate=type==='ok'?1.1:.95;speechSynthesis.cancel();setTimeout(()=>speechSynthesis.speak(u),type==='ok'?380:520)}
function beep(type){if(!st.sound)return;try{
 if(type==='ok'){tone([[523,.09],[659,.09],[784,.09],[1047,.25]]);cheer('ok')}
 else if(type==='bad'){tone([[392,.28,370],[349,.28,330],[311,.5,220]],'sawtooth');cheer('bad')}
 else if(type==='tap')tone([[700,.05,900]],'sine');
 else if(type==='star')tone([[1319,.08],[1760,.14]],'sine');
 else if(type==='win')tone([[523,.12],[659,.12],[784,.12],[1047,.12],[784,.1],[1047,.35]]);
 }catch(e){}}

// ---------- word audio: the recorded clips from the original Quizora ----------
const sprites = {};
function loadSprite(l) {
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  if (!sprites[l]) sprites[l] = fetch('assets/audio-' + l + '.mp3').then(r => { if (!r.ok) throw new Error('missing'); return r.arrayBuffer(); })
    .then(b => new Promise((ok, no) => ac.decodeAudioData(b, ok, no))).catch(e => { sprites[l] = null; throw e; });
  return sprites[l];
}
function clipFor(l, word, slow) {
  const C = (typeof AUDIO_CLIPS !== 'undefined' && AUDIO_CLIPS[l]) || {};
  for (const k of [word, word && word[0].toUpperCase() + word.slice(1), word && word.toLowerCase()]) {
    if (k && C[k]) return slow && C[k + '|slow'] ? C[k + '|slow'] : C[k];
  }
  return null;
}
function speak(word, lang, msgEl, slow) {
  const m = $(msgEl); m.textContent = '';
  if (window.speechSynthesis) speechSynthesis.cancel();
  const c = clipFor(lang, word, slow);
  if (c) {
    m.textContent = 'Playing…';
    loadSprite(lang).then(b => { if (ac.state === 'suspended') ac.resume(); const s = ac.createBufferSource(); s.buffer = b; s.connect(ac.destination); s.start(0, c[0], c[1]); setTimeout(() => m.textContent = '', c[1] * 1000 + 300); })
      .catch(() => { m.textContent = 'Could not play the sound. Tap again.'; });
    return;
  }
  if (lang === 'kn') { m.textContent = 'No recording for this word yet.'; return; }
  if (!('speechSynthesis' in window)) { m.textContent = 'Sound is not available in this browser.'; return; }
  const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith(lang));
  const u = new SpeechSynthesisUtterance(word); u.lang = VOICE[lang]; if (v) u.voice = v; u.rate = slow ? .7 : .85; speechSynthesis.speak(u);
}
if ('speechSynthesis' in window) speechSynthesis.getVoices();
// "say it" parts from the pronunciation data, loud part in capitals
function sayIt(lang, word, fallback) {
  const P2 = (typeof PRONOUNCE !== 'undefined' && PRONOUNCE[lang]) || {};
  const p = P2[word] || P2[word && word[0].toUpperCase() + word.slice(1)];
  if (p && p.say) return p.say.map((s, i) => i === p.sayStress ? s.toUpperCase() : s).join('-');
  return fallback || '';
}

// ---------- screens ----------
const SCR = ['sTitle', 'sMap', 'sHow', 'sBadges', 'sQuiz', 'sRes', 'sReview'];
let prev = 'sTitle';
function show(id, g) {
  SCR.forEach(s => $(s).classList.toggle('hidden', s !== id));
  document.body.classList.toggle('blend', !g);
  if (g) document.body.dataset.g = g; else delete document.body.dataset.g;
  if (id !== 'sRes') stopConfetti();
  if (id !== 'sHow') { const v = $('howVid'); if (v) v.pause(); }
  window.scrollTo(0, 0);
}
const bar = (n, t) => { let h = ''; for (let i = 0; i < t; i++) h += `<i class="${i < n ? 'on' : ''}"></i>`; return h; };
const starsOf = (g, lvl) => (P && P.stars[st.lang + '|' + g + '|' + lvl]) || 0;
const unlocked = (g, j) => j === 0 || starsOf(g, LV[j - 1]) >= 1;

// ---------- 1. TITLE ----------
function renderTitle() {
  $('logo').innerHTML = 'QUIZORA'.split('').map((c, i) => `<span style="animation-delay:${i * .12}s">${c}</span>`).join('');
  $('tLevel').textContent = nice(today());
  $('sound').textContent = 'Sound: ' + (st.sound ? 'on' : 'off');
  $('nameIn').value = st.name || '';
  $('langs').innerHTML = Object.keys(LANG).map(l => `<button class="lang ${l === st.lang ? 'on' : ''}" data-l="${l}">${LANG[l]}</button>`).join('');
  $('tLine').textContent = P ? `${P.streak} day streak · Level ${P.level} · ${P.xp} XP` : '';
  show('sTitle');
}

// ---------- 2. MAP ----------
const POS = [[26, 80], [70, 58], [34, 36]];
async function renderMap() {
  prev = 'sMap';
  try { await refresh(); } catch (e) { return failed(e, renderMap); }
  $('mLv').textContent = nice(today()); $('mStreak').textContent = P.streak + ' day streak';
  $('hello').textContent = (st.name ? 'Hi ' + st.name + '!' : 'Hi!') + ' Word of the day:';
  api('wod?lang=' + st.lang + '&g=' + st.dg + '&day=' + today()).then(w => {
    $('wod').textContent = w.w; $('wodMean').textContent = w.mean; $('wodMsg').textContent = '';
    const hear = () => { beep('tap'); speak(w.w, st.lang, 'wodMsg', st.dg === 'kids'); };
    $('wodHear').onclick = hear; $('mascot').onclick = hear;
    $('mascot').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hear(); } };
  }).catch(() => {});
  // daily card
  const d = P.daily; const g0 = d ? d.g : st.dg; const z = ZC[g0]; const n = d ? d.at : 0;
  $('mDaily').innerHTML = `<div style="background:${z.zc};border:2.5px solid ${z.zi};border-radius:10px;padding:10px 12px;box-shadow:4px 4px 0 ${z.zs};color:${z.zi};display:flex;flex-direction:column;gap:8px">
 <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:nowrap"><b style="font-size:16px;color:${z.zh};white-space:nowrap">${I.star(1)} Daily</b><div class="bar grow" style="--ink:${z.zi};--hi:${z.zh};--bg:${z.zb}">${bar(n, 5)}</div><b style="white-space:nowrap">${n}/5</b></div>
 <div class="row" style="gap:6px;flex-wrap:nowrap">${d ? `<span style="font-size:13px;color:${z.zs};white-space:nowrap">${LANG[d.lang]} · ${GN[d.g]}</span>` : `<span class="row" style="gap:5px;flex-wrap:nowrap" id="dgPick">${Object.keys(GN).map(g => `<button data-dg="${g}" aria-pressed="${g === st.dg}" style="min-height:38px;font-size:13px;font-weight:700;padding:4px 9px;border-radius:6px;border:2px solid ${ZC[g].zi};background:${g === st.dg ? ZC[g].zh : 'transparent'};color:${g === st.dg ? ZC[g].zb : ZC[g].zh}">${GN[g]}</button>`).join('')}</span>`}
 <span class="grow"></span>${d && d.done ? `<button class="btn small" id="dSee" style="--ink:${z.zi};--acc:${z.zb};white-space:nowrap">Done ${I.check}</button>` : `<button class="btn small main" id="dGo" style="--ink:${z.zi};--hi:${z.zh};--bg:${z.zb};--soft:${z.zs};white-space:nowrap">${n ? 'Continue' : 'Start'}</button>`}</div></div>`;
  const dp = $('dgPick'); if (dp) dp.onclick = e => { const b = e.target.closest('[data-dg]'); if (b) { st.dg = b.dataset.dg; save(); beep('tap'); renderMap(); } };
  const go = $('dGo'); if (go) go.onclick = () => { beep('tap'); startDaily(); };
  const see = $('dSee'); if (see) see.onclick = () => finishRound('daily', false);
  // journey: one zone per screen
  const order = Object.keys(GN);
  $('ztabs').innerHTML = order.map((g, i) => { const z = ZC[g]; return `<button class="ztab" data-z="${i}" style="--zb:${z.zb};--zs:${z.zs};--zi:${z.zi};--zh:${z.zh}">${GN[g]}</button>`; }).join('');
  $('zones').innerHTML = order.map(g => {
    const z = ZC[g]; const got = LV.reduce((a, l) => a + starsOf(g, l), 0);
    const route = `<svg class="route" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M${POS.map(p => p.join(' ')).join(' L')}" fill="none" stroke="${z.zi}" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
    let nodes = '', found = false;
    POS.forEach(([x, y], j) => {
      const s = starsOf(g, LV[j]), open = unlocked(g, j); const now = open && !s && !found; if (now) found = true;
      nodes += `<button class="stop ${s ? 'done' : ''} ${open ? '' : 'lock'} ${now ? 'now' : ''}" style="left:${x}%;top:${y}%" data-g="${g}" data-j="${j}" ${open ? '' : 'disabled'} aria-label="${GN[g]} ${LVN[LV[j]]}${open ? '' : ' locked'}">${open ? (s ? I.check : j + 1) : I.lock}</button>`;
      nodes += `<div class="stars" style="left:${x}%;top:calc(${y}% + 38px)">${open ? [0, 1, 2].map(k => I.star(k < s)).join('') : ''}<div style="font-size:12px;font-weight:700;text-align:center">${LVN[LV[j]]}</div></div>`;
      if (now) nodes += `<div class="flag" style="left:${x + (x < 50 ? 26 : -26)}%;top:${y}%">Play</div>`;
    });
    return `<div class="zone" style="--zb:${z.zb};--zc:${z.zc};--zs:${z.zs};--zi:${z.zi};--zh:${z.zh}">${SCENE[g]}${route}<div class="zhead"><div><b>${GR[g]}</b><span>${ZSUB[g]} · ${LANG[st.lang]}</span></div><span class="zchip">${I.star(1)} ${got}/9</span></div>${nodes}</div>`;
  }).join('');
  const wrap = $('zones'); const setTab = i => document.querySelectorAll('.ztab').forEach((b, k) => b.classList.toggle('on', k === i));
  const zi = Math.max(0, order.indexOf(st.zone || st.dg)); setTab(zi);
  show('sMap');
  requestAnimationFrame(() => wrap.scrollLeft = zi * (wrap.clientWidth + 14));
  $('ztabs').onclick = e => { const b = e.target.closest('[data-z]'); if (!b) return; beep('tap'); const i = +b.dataset.z; setTab(i); wrap.scrollTo({ left: i * (wrap.clientWidth + 14), behavior: 'smooth' }); st.zone = order[i]; save(); };
  wrap.onscroll = () => { const i = Math.round(wrap.scrollLeft / (wrap.clientWidth + 14)); setTab(i); if (st.zone !== order[i]) { st.zone = order[i]; save(); } };
}

// ---------- BADGES + LEADERBOARD ----------
const BADGE_ICON = { first: 'diamond', star: 'star', champ: 'crown', stars9: 'spark', words100: 'diamond' };
const badgeGrid = list => `<div class="stats" style="grid-template-columns:repeat(auto-fit,minmax(120px,1fr))">${list.map(b => `<div class="badge ${b.got === false ? 'locked' : 'pop'}"><b>${BADGE_ICON[b.id] === 'star' ? I.star(1) : I[BADGE_ICON[b.id]]}</b><div style="font-weight:700;font-size:14px">${esc(b.name)}</div><span>${esc(b.how)}</span></div>`).join('')}</div>`;
async function renderBadges() {
  try { await refresh(); } catch (e) { return failed(e, renderBadges); }
  let top = []; try { top = await api('scores'); } catch (e) {}
  $('bBody').innerHTML = `<div class="box stack"><div class="row" style="justify-content:space-between"><h2>Level ${P.level}</h2><b>${P.levelXp}/${P.perLevel} XP</b></div><div class="lvbar"><i style="width:${P.levelXp / P.perLevel * 100}%"></i></div>
 <div class="stats"><div class="stat"><b>${P.streak}</b><span>day streak</span></div><div class="stat"><b>${P.learned}</b><span>words learned</span></div><div class="stat"><b>${Object.values(P.stars).reduce((a, b) => a + b, 0)}</b><span>map stars</span></div></div></div>
 <div class="lbl">BADGES</div>${badgeGrid(P.badges)}
 <div class="lbl">TOP PLAYERS</div><div class="flat">${top.length ? top.map((t, i) => `<div class="wl" style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1.5px solid var(--soft)"><span>${i + 1}. ${esc(t.name)}</span><b>${t.xp} XP</b></div>`).join('') : '<span class="muted">No scores yet. Be the first!</span>'}</div>`;
  show('sBadges');
}

// ---------- QUIZ ----------
let R = null, tm = null, t0 = 0, busy = false;
async function startDaily() {
  try { const v = await api('daily', { id: st.id, day: today(), lang: st.lang, g: st.dg }); openRound(v); }
  catch (e) { failed(e, startDaily); }
}
async function startStop(g, lvl) {
  try { const v = await api('stop', { id: st.id, lang: st.lang, g, lvl }); openRound(v); }
  catch (e) { failed(e, () => startStop(g, lvl)); }
}
function openRound(v) {
  R = { kind: v.kind, lang: v.lang, g: v.g, lvl: v.lvl, total: v.total, fifty: !!v.fifty, answers: v.answers.slice() };
  if (v.done || !v.question) return finishRound(v.kind, false);
  ask(v.question);
}
function ask(q) {
  R.q = q; t0 = Date.now(); busy = false;
  $('qInfo').textContent = (R.kind === 'daily' ? 'Daily' : GN[R.g] + ' · ' + LVN[R.lvl]) + ' · ' + (q.i + 1) + '/' + q.total;
  $('qBar').innerHTML = bar(q.i, q.total);
  $('qAsk').textContent = q.spell ? 'TYPE THE WORD THAT MEANS' : (q.word ? 'WHAT DOES THIS MEAN?' : 'QUESTION');
  $('qWord').textContent = q.word || q.prompt;
  $('qHear').classList.toggle('hidden', q.spell || !q.hear); $('qHearMsg').textContent = '';
  $('opts').innerHTML = q.spell ? '' : q.options.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${'ABCD'[k]}</span><span class="t">${esc(o)}</span><span class="m"></span></button>`).join('');
  $('opts').classList.toggle('hidden', q.spell);
  $('spellForm').classList.toggle('hidden', !q.spell); $('spellErr').classList.add('hidden'); $('spellIn').value = '';
  $('fifty').classList.toggle('hidden', q.spell || R.fifty);
  $('qXpNote').textContent = R.kind === 'daily' ? '+10 XP' : 'Earn stars';
  $('qFoot').classList.remove('hidden'); $('explain').classList.add('hidden');
  show('sQuiz', R.g); if (q.spell) setTimeout(() => $('spellIn').focus(), 50);
  clearInterval(tm); const el = $('timer'); el.classList.remove('low');
  let t = 15; el.textContent = t;
  tm = setInterval(() => { t--; el.textContent = t; el.classList.toggle('low', t <= 5); if (t <= 0) { clearInterval(tm); answer(null); } }, 1000);
}
async function answer(pick) {
  if (busy) return; busy = true; clearInterval(tm);
  $('timer').innerHTML = I.pause; $('timer').classList.remove('low');
  document.querySelectorAll('.opt').forEach(b => b.disabled = true);
  const secs = Math.round((Date.now() - t0) / 100) / 10;
  let r;
  try { r = await api('answer', { id: st.id, day: today(), kind: R.kind, i: R.q.i, pick, secs }); }
  catch (e) {
    if (e.status === 409 && e.data && e.data.at !== undefined) {   // already answered (for example the reply got lost): continue from the server
      try { const v = await api('resume', { id: st.id, day: today(), kind: R.kind }); return v.question ? (R.answers = v.answers.slice(), ask(v.question)) : finishRound(R.kind, true); }
      catch (e2) { return renderMap(); }
    }
    if (e.status === 409) { toast(e.message); return renderMap(); }
    busy = false; document.querySelectorAll('.opt:not(.gone)').forEach(b => b.disabled = false);
    return failed(e, () => answer(pick));
  }
  const ok = r.ok, x = r.explain; beep(ok ? 'ok' : 'bad');
  R.answers.push({ ok }); R.next = r.next; R.last = r.last;
  document.querySelectorAll('.opt').forEach(b => {
    const tx = R.q.options[b.dataset.k];
    if (tx === x.answer) { b.classList.add('ok'); b.querySelector('.m').innerHTML = I.check; }
    else if (tx === pick) { b.classList.add('bad'); b.querySelector('.m').innerHTML = I.cross; }
  });
  $('qFoot').classList.add('hidden'); $('spellForm').classList.add('hidden');
  const say = sayIt(R.lang, x.hear, x.say);
  const ex = x.ex ? esc(x.ex).replace(esc(x.word), `<mark style="background:var(--hi);color:var(--bg);padding:0 4px;border-radius:3px">${esc(x.word)}</mark>`) : '';
  $('explain').innerHTML = `
 <div class="pop" style="display:flex;justify-content:space-between;padding:12px 14px;border-radius:var(--r);border:2.5px ${ok ? 'solid' : 'dashed'} ${ok ? 'var(--ink)' : 'var(--soft)'};background:${ok ? 'var(--acc)' : 'var(--bg)'};color:${ok ? 'var(--ink)' : 'var(--soft)'};${ok ? 'box-shadow:5px 5px 0 var(--soft)' : ''}"><b>${ok ? I.check + ' Correct!' : r.timeUp ? 'Time up' : I.cross + ' Not quite'}</b><b>${r.xp ? '+' + r.xp + ' XP' : ''}</b></div>
 ${!ok ? `<p class="muted" style="margin:0">${r.timeUp || pick === null ? '' : 'Your answer: ' + esc(pick) + ' · '}Right answer: ${esc(x.answer)}</p>` : ''}
 <div class="box stack pop" style="gap:10px">
  <div class="row" style="justify-content:space-between"><span class="row" style="gap:10px"><h2 style="font-size:26px;color:var(--hi)">${esc(x.isQ ? x.answer : x.word)}</h2>${x.pos ? `<span class="pill">${esc(x.pos)}</span>` : ''}</span>${x.isQ ? '' : `<button class="btn small" id="eHear">${I.sound} Hear it</button>`}</div>
  ${say ? `<div class="muted">say it: ${esc(say)}</div>` : ''}
  <div><div class="lbl">${x.isQ ? 'ANSWER' : 'MEANING'}</div><div style="font-size:18px">${esc(x.mean)}</div></div>
  ${ex ? `<div class="flat" style="background:var(--bg)"><div class="lbl">EXAMPLE</div><div style="font-size:17px">${ex}</div></div>` : ''}
  ${x.tip ? `<div class="muted">${esc(x.tip)}</div>` : ''}
  <p class="muted" id="eHearMsg" style="margin:0;font-size:14px"></p></div>
 ${!ok ? '<p class="muted" style="margin:0;text-align:center">Saved to Review mistakes</p>' : ''}
 <button class="btn main" id="next">${r.last ? 'See results' : 'Next question ›'}</button>
 <p class="muted" style="margin:0;text-align:center;font-size:14px">The timer is paused. Take your time.</p>`;
  $('explain').classList.remove('hidden');
  const eh = $('eHear'); if (eh) eh.onclick = () => speak(x.hear, R.lang, 'eHearMsg', R.g === 'kids');
  $('next').onclick = () => { beep('tap'); R.last ? finishRound(R.kind, true) : ask(R.next); };
  $('next').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
async function finishRound(kind, animate) {
  try { const res = await api('finish', { id: st.id, day: today(), kind }); showResults(res, animate); }
  catch (e) { if (e.status === 409) { toast(e.message); return renderMap(); } failed(e, () => finishRound(kind, animate)); }
}

// ---------- RESULTS ----------
const RANK = ['Keep going!', 'Nice try!', 'Good job!', 'Word Wizard!'];
let lastRes = null;
function showResults(r, animate) {
  lastRes = r; const done = r.words;
  const acc = r.total ? Math.round(r.score / r.total * 100) : 0;
  const avg = done.length ? (done.reduce((a, x) => a + (x.secs || 0), 0) / done.length).toFixed(1) : '0';
  const miss = done.filter(x => !x.ok);
  const sub = r.kind === 'daily' ? nice(r.sub) + ' · ' + LANG[r.lang] + ' · ' + GN[r.g] : GR[r.g] + ' · ' + LVN[r.lvl] + ' · ' + LANG[r.lang];
  $('resBody').innerHTML = `
 <div class="top"><button class="btn small" id="resMap">‹ Map</button><span class="pill">${nice(today())}</span></div>
 <div style="text-align:center" class="stack">
  <h1 style="font-size:40px">${esc(r.title)}</h1><p class="muted" style="margin:-8px 0 0">${esc(sub)}</p>
  <div class="bigstars" id="bs"><i>${I.star(1)}</i><i>${I.star(1)}</i><i>${I.star(1)}</i></div>
  <div><span class="bigscore" id="bigScore">0</span><span style="font-size:28px;font-weight:700" class="muted"> / ${r.total}</span></div>
  <h2 style="color:var(--hi)">${RANK[r.stars]}</h2></div>
 <div class="stats"><div class="stat"><b>${r.score}</b><span>correct</span></div><div class="stat"><b>${acc}%</b><span>accuracy</span></div><div class="stat"><b>${avg}s</b><span>avg time</span></div></div>
 <div class="box stack" style="gap:8px">
  <div class="row" style="justify-content:space-between"><b id="lvTxt">Level ${r.lvBefore}</b><b style="color:var(--hi)">+<span id="xpCount">0</span> XP</b></div>
  <div class="lvbar"><i id="lvFill" style="width:${(r.xpBefore % XP_LV) / XP_LV * 100}%"></i></div>
  ${r.rows.map(([a, b]) => `<div class="row" style="justify-content:space-between;font-size:15px"><span class="muted">${esc(a)}</span><span>${esc(b)}</span></div>`).join('')}
  ${r.kind === 'daily' ? `<div class="row" style="justify-content:space-between;font-size:15px"><span class="muted">Daily streak</span><span>${r.streak} day${r.streak === 1 ? '' : 's'}</span></div>` : ''}
  <div id="lvUp" class="hidden" style="text-align:center;font-weight:700;font-size:20px;color:var(--hi)">LEVEL UP! Now level ${r.lvAfter}</div></div>
 ${r.newBadges.length ? `<div class="lbl">NEW BADGE UNLOCKED</div>${badgeGrid(r.newBadges)}` : ''}
 <div class="lbl">WORDS THIS ROUND</div>
 <div class="flat">${done.map(x => `<div class="wl"><span><b style="color:var(--hi)">${esc(x.isQ ? x.answer : x.word)}</b> · ${esc(x.mean)}</span><b style="${x.ok ? '' : 'color:var(--soft)'}">${x.ok ? I.check : I.cross}</b></div>`).join('')}</div>
 ${r.nextLvl ? `<button class="btn main" id="resNext">Next stop: ${LVN[r.nextLvl]}</button>` : ''}
 ${r.kind === 'stop' ? `<button class="btn ${r.nextLvl ? '' : 'main'}" id="resAgain">${r.stars < 3 ? 'Try again for 3 stars' : 'Play again'}</button>` : ''}
 ${miss.length ? `<button class="btn" id="resReview">Review mistakes (${miss.length})</button>` : ''}
 <button class="btn" id="resHome">Back to map</button>
 ${r.kind === 'daily' ? '<p class="muted" style="text-align:center;margin:0">Today\'s rewards are saved. New words tomorrow!</p>' : ''}`;
  $('resMap').onclick = $('resHome').onclick = renderMap;
  const n = $('resNext'); if (n) n.onclick = () => startStop(r.g, r.nextLvl);
  const a = $('resAgain'); if (a) a.onclick = () => startStop(r.g, r.lvl);
  const rv = $('resReview'); if (rv) rv.onclick = () => renderReview(r);
  show('sRes', r.g);
  const stars = [...$('bs').children];
  if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stars.forEach((s, i) => s.classList.toggle('on', i < r.stars)); $('bigScore').textContent = r.score; $('xpCount').textContent = r.xpGain;
    $('lvFill').style.width = (r.xpAfter % XP_LV) / XP_LV * 100 + '%'; $('lvTxt').textContent = 'Level ' + r.lvAfter; if (r.lvAfter > r.lvBefore) $('lvUp').classList.remove('hidden'); return;
  }
  let c = 0; const ci = setInterval(() => { $('bigScore').textContent = Math.min(++c, r.score); if (c >= r.score) clearInterval(ci); }, 90);
  stars.forEach((s, i) => { if (i < r.stars) setTimeout(() => { s.classList.add('on'); beep('star'); }, 500 + i * 350); });
  let x = 0; const step = Math.max(1, Math.ceil(r.xpGain / 30)); const xi = setInterval(() => { x = Math.min(r.xpGain, x + step); $('xpCount').textContent = x; if (x >= r.xpGain) clearInterval(xi); }, 40);
  setTimeout(() => {
    const f = $('lvFill');
    if (r.lvAfter > r.lvBefore) { f.style.width = '100%'; setTimeout(() => { f.style.transition = 'none'; f.style.width = '0%'; void f.offsetWidth; f.style.transition = ''; f.style.width = (r.xpAfter % XP_LV) / XP_LV * 100 + '%'; $('lvTxt').textContent = 'Level ' + r.lvAfter; const u = $('lvUp'); u.classList.remove('hidden'); u.classList.add('lvup'); beep('win'); }, 1250); }
    else f.style.width = (r.xpAfter % XP_LV) / XP_LV * 100 + '%';
  }, 600);
  if (r.stars >= 2) { setTimeout(() => beep('win'), 500 + r.stars * 350); confetti(); }
}
// ---------- CONFETTI ----------
let cf=null;
function confetti(){const cv=$('confetti'),cx=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;
 const cols=['#E5C7F6','#C68DEB','#F5D76A','#B78400','#C7CBB8','#FAF5FF'];
 const ps=Array.from({length:120},()=>({x:Math.random()*cv.width,y:-20-Math.random()*cv.height*.5,vx:(Math.random()-.5)*3,vy:2+Math.random()*3,s:6+Math.random()*6,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[Math.floor(Math.random()*cols.length)]}));
 const t0=performance.now();stopConfetti();
 const draw=t=>{cx.clearRect(0,0,cv.width,cv.height);ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);cx.restore()});
  if(t-t0<3200)cf=requestAnimationFrame(draw);else cx.clearRect(0,0,cv.width,cv.height)};cf=requestAnimationFrame(draw)}
function stopConfetti(){if(cf)cancelAnimationFrame(cf);cf=null;const cv=$('confetti');cv.getContext('2d').clearRect(0,0,cv.width,cv.height)}


// ---------- REVIEW (practice only, on this phone) ----------
function renderReview(r) {
  const miss = r.words.filter(x => !x.ok);
  $('rInfo').textContent = miss.length + ' word' + (miss.length === 1 ? '' : 's');
  $('rBody').innerHTML = miss.map((x, i) => `<div class="box stack" style="gap:8px">
  <div class="row" style="justify-content:space-between"><span class="row" style="gap:10px"><h2 style="color:var(--hi)">${esc(x.isQ ? x.answer : x.word)}</h2>${x.pos ? `<span class="pill">${esc(x.pos)}</span>` : ''}</span>${x.isQ ? '' : `<button class="btn small" data-h="${i}">${I.sound} Hear it</button>`}</div>
  <div class="flat" style="background:var(--bg);border-style:dashed;border-color:var(--soft);color:var(--soft)">You picked: <s>${esc(x.pick == null ? 'time ran out' : x.pick)}</s></div>
  <div><div class="lbl">${x.isQ ? 'ANSWER' : 'MEANING'}</div><div style="font-size:18px">${esc(x.mean)}</div></div>
  ${x.ex ? `<div><div class="lbl">EXAMPLE</div><div>${esc(x.ex)}</div></div>` : ''}${x.tip ? `<div class="muted">${esc(x.tip)}</div>` : ''}<p class="muted" id="rh${i}" style="margin:0;font-size:14px"></p></div>`).join('');
  $('rBody').onclick = e => { const b = e.target.closest('[data-h]'); if (b) speak(miss[b.dataset.h].hear, r.lang, 'rh' + b.dataset.h, r.g === 'kids'); };
  show('sReview', r.g);
}

// ---------- EVENTS ----------
$('qHear').innerHTML = I.sound + ' Hear it'; $('wodHear').innerHTML = I.sound;
$('langs').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; st.lang = b.dataset.l; save(); beep('tap'); renderTitle(); };
$('nameIn').onchange = () => { st.name = $('nameIn').value.replace(/[^\p{L}\p{N} _.-]/gu, '').trim().slice(0, 16); save(); };
$('startBtn').onclick = () => { $('nameIn').onchange(); beep('win'); renderMap(); };
$('sound').onclick = () => { st.sound = !st.sound; save(); beep('tap'); renderTitle(); };
$('tHow').onclick = () => { prev = 'sTitle'; show('sHow'); };
$('tBadges').onclick = () => { prev = 'sTitle'; renderBadges(); };
// Voice Translate is its own app (React, on Vercel); the server sends this player there
$('tVoice').onclick = () => { location.href = '/voice?id=' + encodeURIComponent(st.id || '') + '&lang=' + encodeURIComponent(st.lang || 'en'); };
document.querySelectorAll('.backBtn').forEach(b => b.onclick = () => prev === 'sMap' ? renderMap() : renderTitle());
$('mBack').onclick = renderTitle;
$('zones').onclick = e => { const b = e.target.closest('.stop'); if (b && !b.disabled) { beep('tap'); startStop(b.dataset.g, LV[+b.dataset.j]); } };
$('quit').onclick = () => { clearInterval(tm); if (window.speechSynthesis) speechSynthesis.cancel(); renderMap(); };
$('opts').onclick = e => { const b = e.target.closest('.opt'); if (b && !b.disabled) answer(R.q.options[b.dataset.k]); };
$('spellForm').onsubmit = e => { e.preventDefault(); const v = $('spellIn').value; if (!v.trim()) { $('spellErr').classList.remove('hidden'); return; } answer(v); };
$('spellIn').oninput = () => $('spellErr').classList.add('hidden');
$('fifty').onclick = async () => {
  if (R.fifty) return; R.fifty = true; beep('tap'); $('fifty').classList.add('hidden');
  // the server says which 2 wrong answers to hide (the page never knows the right answer early)
  try { const r = await api('fifty', { id: st.id, kind: R.kind, i: R.q.i });
    document.querySelectorAll('.opt').forEach(b => { if (r.hide.includes(R.q.options[b.dataset.k])) { b.classList.add('gone'); b.disabled = true; } });
  } catch (e) { failed(e); }
};
$('qHear').onclick = () => speak(R.q.hear, R.lang, 'qHearMsg', R.g === 'kids');
$('rBack').onclick = () => lastRes && showResults(lastRes, false);
renderTitle();
refresh().then(renderTitle).catch(() => {});
})();
