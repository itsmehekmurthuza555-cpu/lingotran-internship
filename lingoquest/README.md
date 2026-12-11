# Quizora

**Your daily dose of knowledge.** A retro arcade word quiz for English, Kannada and Spanish.

Task 5 of the Lingotran LaunchPad internship (Day 5). The task started as "LingoQuest", a small
Kannada vocabulary quiz, and grew into Quizora after my mentor's feedback.

## How to play

1. Type your name and press **START** (or tap **HOW TO PLAY** to watch the demo video first).
2. Pick a language: **English**, **Kannada** or **Spanish**.
3. Pick who is playing: **Kids**, **Teens** or **Pros**. Each one has its own look and its own words.
4. Choose **Easy**, **Medium** or **Hard**.
5. Answer 10 questions before the 15 second timer runs out. Right = green, wrong = red.
6. See your score ("You scored X out of 10"), your rating, and the high scores.

## What's in it

- 3 languages x 3 player groups x 3 levels, with **4 sets of 10 questions** each (1,080 questions).
  Every new game moves to the next set, so friends playing one after another get different questions.
- 2 pixel-art **picture questions** in every round (cave, clay, court, volcano...).
- **Timer, points, streaks and combos**, plus a **50:50** power-up you can use once per game.
- **Hear it**: a speaker button next to the word, and HEAR IT / SLOW buttons after a wrong answer.
- **How to say it**, different for each group:
  - Kids: big letter blocks you can tap to hear
  - Teens: the word in parts with the loud part highlighted
  - Pros: parts, sounds-like, the stress rule (Spanish), joined letters (Kannada) and an example sentence (English)
- **Restart** button, high scores and a "words to practise" list at the end.
- Works on phone and laptop.

## How to run it

Open the folder in VS Code and use **Live Server** (right-click `index.html` > Open with Live Server).

> The sounds are loaded from files, so they need a server. Double-clicking `index.html` opens the
> game, but the HEAR IT buttons stay silent.

## Files

```
lingoquest/
  index.html        the screens (title, how to play, language, player, level, quiz, result)
  style.css         all the styles, including the kids / teens / pros colours
  script.js         the game: questions, timer, score, sounds, spelling help, background
  data/
    questions.js    English questions
    words.js        Kannada + Spanish words and the picture questions
    pronounce.js    syllables, sounds-like and where each audio clip is (made by tools/)
  assets/
    audio-en.mp3, audio-kn.mp3, audio-es.mp3   recorded words
    how-to-play.mp4, how-to-play-poster.jpg    demo video
  tools/
    make_audio.py   makes the audio files and data/pronounce.js
    examples.py     example sentences for the Pros help
```

## About the audio

Most phones and laptops don't have a Kannada voice, so I made my own audio files with
[espeak-ng](https://github.com/espeak-ng/espeak-ng), a free offline voice that speaks all three languages.
In English and Spanish the game uses the device's own voice when it has one, because it sounds more
natural. Otherwise, and always for Kannada, it plays the recorded clips.

To remake the audio after changing words: install espeak-ng, ffmpeg and `pip install pyphen`, save the
word lists as `tools/data.json`, then run `python3 tools/make_audio.py`.

## Credits

Fonts: Press Start 2P, VT323 and Noto Sans Kannada from Google Fonts. Voices: espeak-ng.
