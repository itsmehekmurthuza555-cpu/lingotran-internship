// Voice Translate: speech -> text -> translation.
// VOICE_ENGINE picks the AI: "gemini" (needs GEMINI_API_KEY) or "mock" (sample answers, no key).
// Not set: gemini if a key exists, otherwise mock. Azure can be added here later.

const LANGS = {
  en: { name: 'English', code: 'en-IN' },
  kn: { name: 'Kannada', code: 'kn-IN' },
  es: { name: 'Spanish', code: 'es-ES' }
};

// Chrome/Edge record webm, Safari mp4, Firefox ogg
const AUDIO_TYPES = ['audio/webm', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/wav', 'audio/aac', 'audio/m4a'];
const MAX_AUDIO_BYTES = 1.5 * 1024 * 1024;   // about 15 seconds of compressed speech is far less than this

function engineName() {
  const e = (process.env.VOICE_ENGINE || '').toLowerCase();
  if (e === 'gemini' || e === 'mock') return e;
  return process.env.GEMINI_API_KEY ? 'gemini' : 'mock';
}

function clip(v, max) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, max); }
function tidy(r) {
  return {
    heard: clip(r.heard, 400),
    translation: clip(r.translation, 400),
    say: clip(r.say, 200),            // how to say the translation (in English letters)
    meaning: clip(r.meaning, 300),    // short explanation of a key word
    example: clip(r.example, 300)     // one simple example sentence
  };
}

// The AI sometimes wraps its JSON in ``` marks
function readJson(text) {
  const t = String(text || '').trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  const start = t.indexOf('{'), end = t.lastIndexOf('}');
  if (start < 0 || end < start) throw new Error('AI reply was not JSON');
  return JSON.parse(t.slice(start, end + 1));
}

async function gemini({ audio, mime, from, to }) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw Object.assign(new Error('GEMINI_API_KEY is not set'), { code: 'NO_KEY' });
  const model = process.env.GEMINI_MODEL || 'gemini-flash-latest';
  const f = LANGS[from], t = LANGS[to];

  const prompt =
    `You are the voice helper in Quizora, a language-learning game for kids, teens and adults.\n` +
    `The audio is a person speaking ${f.name}. Do these steps:\n` +
    `1. Write exactly what they said in ${f.name} (use ${f.name} script).\n` +
    `2. Translate it into ${t.name} (use ${t.name} script), natural and simple.\n` +
    `3. Show how to say the ${t.name} translation using English letters.\n` +
    `4. Explain one useful word from the translation in one short English sentence.\n` +
    `5. Give one short, simple example sentence in ${t.name} using that word.\n` +
    `If you cannot hear any clear speech, set "heard" to "" and leave the rest empty.\n` +
    `Keep everything family-friendly. Reply ONLY with this JSON and nothing else:\n` +
    `{"heard":"","translation":"","say":"","meaning":"","example":""}`;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 25000);
  let res;
  try {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        contents: [{ parts: [{ inline_data: { mime_type: mime, data: audio } }, { text: prompt }] }],
        generationConfig: { temperature: 0.2 }
      }),
      signal: ctrl.signal
    });
  } catch (e) {
    throw Object.assign(new Error('Could not reach Gemini: ' + e.message), { code: 'AI_DOWN' });
  } finally { clearTimeout(timer); }

  const body = await res.json().catch(() => ({}));
  if (res.status === 429) throw Object.assign(new Error('Gemini rate limit'), { code: 'AI_BUSY' });
  if (!res.ok) throw Object.assign(new Error(`Gemini error ${res.status}: ${body.error && body.error.message || ''}`), { code: 'AI_DOWN' });

  const parts = (((body.candidates || [])[0] || {}).content || {}).parts || [];
  const text = parts.map(p => p.text || '').join('');
  return tidy(readJson(text));
}

const SAMPLES = {
  en: { heard: 'Good morning, how are you?' },
  kn: { heard: 'ಶುಭೋದಯ, ಹೇಗಿದ್ದೀರಾ?' },
  es: { heard: 'Buenos días, ¿cómo estás?' }
};
const SAMPLE_OUT = {
  en: { translation: 'Good morning, how are you?', say: 'good mor-ning, how are you', meaning: '"Morning" is the early part of the day.', example: 'I drink milk every morning.' },
  kn: { translation: 'ಶುಭೋದಯ, ಹೇಗಿದ್ದೀರಾ?', say: 'shubhodaya, hegiddeeraa', meaning: '"Shubhodaya" means good morning.', example: 'ಶುಭೋದಯ, ಅಮ್ಮ!' },
  es: { translation: 'Buenos días, ¿cómo estás?', say: 'bweh-nos dee-as, koh-mo es-tas', meaning: '"Días" means days; "buenos días" means good morning.', example: 'Buenos días, profesora.' }
};
async function mock({ from, to }) {
  await new Promise(r => setTimeout(r, 400));
  return tidy({ heard: SAMPLES[from].heard, ...SAMPLE_OUT[to] });
}

async function translate(input) {
  return engineName() === 'gemini' ? gemini(input) : mock(input);
}

// Text to speech, for languages the device has no voice for (like Kannada on Windows).
// Gemini sends raw PCM samples, so we add a WAV header to make it playable.
function pcmToWav(pcm, rate = 24000, channels = 1, bits = 16) {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVE', 8);
  h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(channels, 22);
  h.writeUInt32LE(rate, 24); h.writeUInt32LE(rate * channels * bits / 8, 28); h.writeUInt16LE(channels * bits / 8, 32);
  h.writeUInt16LE(bits, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}

async function speak({ text, lang }) {
  if (engineName() !== 'gemini') throw Object.assign(new Error('Speech needs Gemini'), { code: 'NO_KEY' });
  const key = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_TTS_MODEL || 'gemini-3.8-flash-lite-tts';
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 25000);
  let res;
  try {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `Read this ${LANGS[lang].name} text slowly and clearly for a language learner: ${text}` }] }],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: process.env.GEMINI_TTS_VOICE || 'Kore' } } }
        }
      }),
      signal: ctrl.signal
    });
  } catch (e) {
    throw Object.assign(new Error('Could not reach Gemini: ' + e.message), { code: 'AI_DOWN' });
  } finally { clearTimeout(timer); }

  const body = await res.json().catch(() => ({}));
  if (res.status === 429) throw Object.assign(new Error('Gemini rate limit'), { code: 'AI_BUSY' });
  if (!res.ok) throw Object.assign(new Error(`Gemini TTS error ${res.status}: ${body.error && body.error.message || ''}`), { code: 'AI_DOWN' });
  const parts = (((body.candidates || [])[0] || {}).content || {}).parts || [];
  const audio = parts.map(p => p.inlineData || p.inline_data).find(Boolean);
  if (!audio || !audio.data) throw Object.assign(new Error('Gemini sent no audio'), { code: 'AI_DOWN' });
  const mime = String(audio.mimeType || audio.mime_type || '');
  if (/wav|mpeg|mp3|ogg/.test(mime)) return { mime: mime.split(';')[0], audio: audio.data };   // already playable
  const rate = Number((mime.match(/rate=(\d+)/) || [])[1]) || 24000;                             // raw PCM: wrap it
  return { mime: 'audio/wav', audio: pcmToWav(Buffer.from(audio.data, 'base64'), rate).toString('base64') };
}

module.exports = { LANGS, AUDIO_TYPES, MAX_AUDIO_BYTES, engineName, translate, speak, pcmToWav, readJson, tidy };
