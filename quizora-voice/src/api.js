export const API = (import.meta.env.VITE_API_URL || 'https://quizora-bkm2.onrender.com').replace(/\/$/, '');

// Render's free server sleeps when idle, so the first request can take a minute.
// onSlow() lets the page say "waking up…" meanwhile.
async function call(path, options = {}, onSlow) {
  if (!navigator.onLine) throw new Error('You\'re offline. Check your internet and try again.');
  const ctrl = new AbortController();
  const slow = onSlow ? setTimeout(onSlow, 5000) : null;
  const stop = setTimeout(() => ctrl.abort(), 90000);
  try {
    const res = await fetch(API + path, { ...options, signal: ctrl.signal });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
    return data;
  } catch (e) {
    if (e.name === 'AbortError') throw new Error('The server took too long. Please try again.');
    if (e instanceof TypeError) throw new Error('Couldn\'t reach the Quizora server. Check your internet and try again.');
    throw e;
  } finally {
    clearTimeout(slow);
    clearTimeout(stop);
  }
}

export function translate({ vid, from, to, mime, audio }, onSlow) {
  return call('/api/voice/translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ vid, from, to, mime, audio })
  }, onSlow);
}

export function getHistory(vid) {
  return call('/api/voice/history?vid=' + encodeURIComponent(vid));
}

export function speakAudio({ vid, text, lang }, onSlow) {
  return call('/api/voice/speak', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ vid, text, lang })
  }, onSlow);
}
