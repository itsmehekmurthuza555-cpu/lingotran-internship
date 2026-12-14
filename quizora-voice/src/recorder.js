export const MAX_SECONDS = 15;

// each browser supports different formats; use the first one that works
const TYPES = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus', 'audio/ogg'];

export function canRecord() {
  return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
}

export async function startRecording(onDone) {
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  } catch (e) {
    if (e.name === 'NotAllowedError') throw new Error('Microphone is blocked. Click the 🔒 next to the address bar and allow the microphone.');
    if (e.name === 'NotFoundError') throw new Error('No microphone found. Plug one in and try again.');
    throw new Error('Couldn\'t start the microphone.');
  }

  const mimeType = TYPES.find(t => MediaRecorder.isTypeSupported(t)) || '';
  const rec = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
  const chunks = [];
  const started = Date.now();
  rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  rec.onstop = () => {
    stream.getTracks().forEach(t => t.stop());   // turn the mic light off
    const type = (rec.mimeType || mimeType || 'audio/webm');
    onDone({ blob: new Blob(chunks, { type }), mime: type, seconds: (Date.now() - started) / 1000 });
  };
  rec.start();
  const auto = setTimeout(() => rec.state === 'recording' && rec.stop(), MAX_SECONDS * 1000);
  return () => { clearTimeout(auto); if (rec.state === 'recording') rec.stop(); };
}

export function toBase64(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(',')[1] || '');
    r.onerror = () => reject(new Error('Couldn\'t read the recording.'));
    r.readAsDataURL(blob);
  });
}
