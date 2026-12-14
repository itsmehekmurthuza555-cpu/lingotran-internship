# Quizora · Voice Translate (React)

A new section of Quizora: **speak in English, Kannada or Spanish, and see the translation**, with how to say it,
a word tip and an example sentence. Your recent translations are saved.

## How it works

```
Phone mic → React app (Vercel) → Quizora Node.js server (Render) → Gemini AI (speech to text + translate)
                                                                 → MongoDB Atlas (saves your history)
```

1. The browser records up to 15 seconds from the microphone (MediaRecorder).
2. The React app sends the recording to the Quizora server: `POST /api/voice/translate`.
3. The server asks **Google Gemini** to write down what was said and translate it.
4. The server saves the result in **MongoDB Atlas** and sends it back.
5. The page shows it, and 🔊 reads it out with the device's own voice.

The AI key and the database password live only on the server (Render settings), never in this React code.
The "engine" is a switch on the server (`VOICE_ENGINE`), so it can move to Azure Speech later without changing this app.

## Files

| File | What it does |
|---|---|
| `src/App.jsx` | The page: language pickers, mic button, result card, history |
| `src/recorder.js` | Microphone recording (15 second limit) |
| `src/api.js` | Talks to the Quizora server, handles "server waking up" and offline |
| `src/styles.css` | Quizora's neo-brutal look (purple, gold, green) |

## Run it on your laptop

```
cd quizora-voice
npm install
npm run dev
```

Open http://localhost:5173. It talks to the live Quizora server by default.
To use a server on your laptop instead, make a `.env` file with `VITE_API_URL=http://localhost:3000`.

## Put it online (Vercel)

1. vercel.com → **Add New → Project** → import `lingotran-internship`.
2. **Root Directory:** `quizora-voice` (Vercel detects Vite by itself).
3. **Environment variable:** `VITE_API_URL` = `https://quizora-bkm2.onrender.com`
4. Deploy. Then put the Vercel address into Render (`VOICE_APP_URL` and `ALLOWED_ORIGINS`).
