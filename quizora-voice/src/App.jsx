import { useEffect, useRef, useState } from 'react';
import { translate, getHistory, speakAudio } from './api.js';
import { canRecord, startRecording, toBase64, MAX_SECONDS } from './recorder.js';

const LANGS = {
  en: { name: 'English', native: 'English', voice: 'en' },
  kn: { name: 'Kannada', native: 'ಕನ್ನಡ', voice: 'kn' },
  es: { name: 'Spanish', native: 'Español', voice: 'es' }
};
const KEY = 'quizora-voice';
const QUIZORA_URL = 'https://quizora-bkm2.onrender.com/';

function randomId() {
  const a = new Uint8Array(12);
  crypto.getRandomValues(a);
  return [...a].map(b => b.toString(16).padStart(2, '0')).join('');
}
function isWebLink(link) {
  try { return ['http:', 'https:'].includes(new URL(link, location.href).protocol); } catch (e) { return false; }
}
function loadSettings() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { /* ignore */ }
  const url = new URLSearchParams(location.search);
  if (/^[a-f0-9]{24}$/.test(url.get('vid') || '')) s.vid = url.get('vid');     // sent by Quizora
  if (LANGS[url.get('from')]) s.from = url.get('from');
  if (url.get('back')) s.back = url.get('back');
  if (!isWebLink(s.back)) delete s.back;   // only real web links, never javascript: ones
  if (!/^[a-f0-9]{24}$/.test(s.vid || '')) s.vid = randomId();
  if (!LANGS[s.from]) s.from = 'kn';
  if (!LANGS[s.to] || s.to === s.from) s.to = s.from === 'en' ? 'es' : 'en';
  if (location.search) window.history.replaceState(null, '', location.pathname);   // tidy the address bar
  return s;
}

// Use the device's own voice when it has one; otherwise the server makes the sound with Gemini.
function deviceVoice(lang) {
  if (!('speechSynthesis' in window)) return null;
  return speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith(lang)) || null;
}
function speakOnDevice(text, voice) {
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = 0.9;
  speechSynthesis.speak(u);
}
const soundCache = new Map();   // sentences already fetched from the server

export default function App() {
  const [s, setS] = useState(loadSettings);
  const [phase, setPhase] = useState('idle');        // idle | recording | sending
  const [seconds, setSeconds] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  const [items, setItems] = useState([]);
  const stopRef = useRef(null);
  const tickRef = useRef(null);

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* ignore */ } }, [s]);
  useEffect(() => { getHistory(s.vid).then(setItems).catch(() => {}); }, [s.vid]);
  useEffect(() => { if ('speechSynthesis' in window) speechSynthesis.getVoices(); }, []);
  useEffect(() => () => { stopRef.current && stopRef.current(); clearInterval(tickRef.current); }, []);

  const setLang = (side, code) => setS(old => {
    const next = { ...old, [side]: code };
    const other = side === 'from' ? 'to' : 'from';
    if (next[other] === code) next[other] = old[side];   // picking the same language swaps them
    return next;
  });
  const swap = () => setS(old => ({ ...old, from: old.to, to: old.from }));

  async function onRecorded({ blob, mime, seconds: secs }) {
    clearInterval(tickRef.current);
    stopRef.current = null;
    if (secs < 0.7 || blob.size < 1000) { setPhase('idle'); setError('That was too short. Hold on a bit longer and speak clearly.'); return; }
    setPhase('sending');
    setNote('Listening to what you said…');
    try {
      const audio = await toBase64(blob);
      const r = await translate({ vid: s.vid, from: s.from, to: s.to, mime, audio },
        () => setNote('Waking up the server… the first try can take up to a minute.'));
      setResult(r);
      setItems(old => [{ ...r, createdAt: new Date().toISOString() }, ...old].slice(0, 20));
    } catch (e) {
      setError(e.message);
    } finally {
      setPhase('idle');
      setNote('');
    }
  }

  async function onMic() {
    if (phase === 'recording') { stopRef.current && stopRef.current(); return; }
    if (phase !== 'idle') return;
    setError(''); setNote('');
    if (!canRecord()) { setError('This browser can\'t record audio. Try Chrome or Edge.'); return; }
    try {
      stopRef.current = await startRecording(onRecorded);
      setPhase('recording');
      setSeconds(0);
      const start = Date.now();
      tickRef.current = setInterval(() => setSeconds(Math.min(MAX_SECONDS, Math.floor((Date.now() - start) / 1000))), 250);
    } catch (e) {
      setError(e.message);
    }
  }

  async function hear(text, lang) {
    setError('');
    const voice = deviceVoice(LANGS[lang].voice);
    if (voice) { setNote(''); speakOnDevice(text, voice); return; }
    const key = lang + '|' + text;
    try {
      if (!soundCache.has(key)) {
        setNote(`Getting the ${LANGS[lang].name} voice…`);
        const r = await speakAudio({ vid: s.vid, text, lang }, () => setNote('Waking up the server… the first try can take up to a minute.'));
        soundCache.set(key, `data:${r.mime};base64,${r.audio}`);
      }
      setNote('');
      await new Audio(soundCache.get(key)).play();
    } catch (e) {
      setNote('');
      setError(e.message || 'Couldn\'t play the sound.');
    }
  }

  const back = s.back || QUIZORA_URL;
  const micLabel = phase === 'recording' ? `Stop (${MAX_SECONDS - seconds}s)` : phase === 'sending' ? 'Translating…' : 'Tap to speak';

  return (
    <main className="page">
      <header className="top">
        <a className="btn small" href={back}>‹ Quizora</a>
        <span className="pill">Voice Translate</span>
      </header>

      <h1 className="logo">Say it. <span>Learn it.</span></h1>
      <p className="lead">Speak in one language and Quizora tells you how to say it in another.</p>

      <section className="langs" aria-label="Languages">
        <LangPicker label="I'll speak" value={s.from} onPick={c => setLang('from', c)} />
        <button className="swap" onClick={swap} aria-label="Swap languages" disabled={phase !== 'idle'}>⇄</button>
        <LangPicker label="Translate to" value={s.to} onPick={c => setLang('to', c)} />
      </section>

      <button
        className={'mic ' + phase}
        onClick={onMic}
        disabled={phase === 'sending'}
        aria-label={micLabel}
        style={{ '--p': phase === 'recording' ? seconds / MAX_SECONDS : 0 }}
      >
        <span className="micIcon" aria-hidden="true">{phase === 'sending' ? '…' : phase === 'recording' ? '■' : '🎙'}</span>
        <span className="micText">{micLabel}</span>
      </button>
      <p className="hint">{phase === 'recording' ? `Speak in ${LANGS[s.from].name} now…` : `Up to ${MAX_SECONDS} seconds. Tap again to stop.`}</p>

      {error && <p className="msg error" role="alert">{error}</p>}
      {note && <p className="msg" role="status">{note}</p>}

      {result && <ResultCard r={result} onHear={hear} />}

      {items.length > 0 && (
        <section className="history" aria-label="Your recent translations">
          <h2>Your recent translations</h2>
          <ul>
            {items.map((it, i) => (
              <li key={i}>
                <button className="histItem" onClick={() => { setResult(it); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                  <span className="tag">{LANGS[it.from]?.name} → {LANGS[it.to]?.name}</span>
                  <span className="hHeard">{it.heard}</span>
                  <span className="hTrans">{it.translation}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="foot">Translations by AI can have mistakes. Check important words with your teacher.</footer>
    </main>
  );
}

function LangPicker({ label, value, onPick }) {
  return (
    <div className="picker">
      <span className="pickLabel">{label}</span>
      <div className="chips" role="radiogroup" aria-label={label}>
        {Object.entries(LANGS).map(([code, l]) => (
          <button key={code} role="radio" aria-checked={value === code} className={'chip' + (value === code ? ' on' : '')} onClick={() => onPick(code)}>
            {l.native}
          </button>
        ))}
      </div>
    </div>
  );
}

function ResultCard({ r, onHear }) {
  return (
    <section className="card" aria-live="polite">
      <div className="row">
        <span className="tag">You said ({LANGS[r.from]?.name})</span>
        <button className="btn small" onClick={() => onHear(r.heard, r.from)}>🔊 Hear</button>
      </div>
      <p className="heard">{r.heard}</p>

      <div className="row">
        <span className="tag gold">{LANGS[r.to]?.name}</span>
        <button className="btn small gold" onClick={() => onHear(r.translation, r.to)}>🔊 Hear it</button>
      </div>
      <p className="trans">{r.translation}</p>
      {r.say && <p className="say">Say it: <b>{r.say}</b></p>}

      {(r.meaning || r.example) && (
        <div className="learn">
          {r.meaning && <p><b>Word tip:</b> {r.meaning}</p>}
          {r.example && <p><b>Example:</b> {r.example}</p>}
        </div>
      )}
    </section>
  );
}
