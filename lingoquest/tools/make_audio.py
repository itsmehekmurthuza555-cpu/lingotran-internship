"""Makes the audio files and the "how to say it" data for Quizora.

Run it once after changing words:  python3 tools/make_audio.py
It writes:
  assets/audio-en.mp3, audio-kn.mp3, audio-es.mp3   (all clips of a language in one file)
  data/pronounce.js                          (where each clip is + syllables, sounds-like, notes)
Voices come from espeak-ng, which works offline and has Kannada, English and Spanish.
"""
import json, os, re, subprocess, wave, array, unicodedata
import pyphen
from examples import EXAMPLES

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
# data.json = the word lists from data/*.js saved as JSON (see README)
data = json.load(open(os.path.join(HERE, 'data.json')))
Q, W, P = data['Q'], data['W'], data['P']

# ---------- 1. Which words need audio and help ----------
def english_word(item):
    one = ' ' not in item[0]
    m = re.search(r'"([^"]+)"', item[0])
    if one: return item[0]
    if m and 'opposite' not in item[0]: return m.group(1)
    return item[1]

def english_ask(item):
    if ' ' not in item[0]: return item[0]
    m = re.search(r'"([^"]+)"', item[0])
    return m.group(1) if m else None

help_words = {'en': {}, 'kn': {}, 'es': {}}   # word -> set of groups
speak_only = {'en': set(), 'kn': set(), 'es': set()}

for g, lv in Q.items():
    for l, sets in lv.items():
        for s in sets:
            for it in s:
                w = english_word(it)
                if len(w) <= 22: help_words['en'].setdefault(w, set()).add(g)
                a = english_ask(it)
                if a: speak_only['en'].add(a)
for g, lv in W.items():
    for l, sets in lv.items():
        for s in sets:
            for e in s:
                help_words['kn'].setdefault(e[1], set()).add(g)
                help_words['es'].setdefault(e[3], set()).add(g)
                speak_only['en'].add(e[0])          # "What is "Water" in Kannada?"
for l, pics in P.items():
    for p in pics:
        for g in ('kids', 'teens', 'pros'):
            help_words['en'].setdefault(p[0], set()).add(g)
            help_words['kn'].setdefault(p[1], set()).add(g)
            help_words['es'].setdefault(p[3], set()).add(g)

# ---------- 2. English: syllables, stress, sounds-like ----------
EN_HYPH = pyphen.Pyphen(lang='en_US', left=1, right=1)
VOW = {'ɪ':'i','ᵻ':'i','i':'ee','iː':'ee','ɛ':'e','e':'e','æ':'a','ʌ':'u','ə':'uh','ɐ':'uh','ɑː':'ah','ɑ':'ah',
       'ɒ':'o','ɔː':'aw','ɔ':'aw','ʊ':'oo','uː':'oo','u':'oo','eɪ':'ay','aɪ':'eye','ɔɪ':'oy','aʊ':'ow','oʊ':'oh',
       'əʊ':'oh','oː':'oh','o':'oh','ɜː':'ur','ɝ':'ur','ɚ':'er','ɪɹ':'eer','ɛɹ':'air','ʊɹ':'oor','ɑːɹ':'ar',
       'oːɹ':'or','ɔːɹ':'or','ɔɹ':'or','iə':'ee-uh','aɪɚ':'eye-er','aɪə':'eye-uh','a':'a','aɪʊ':'eye-oo',
       'n̩':'un','l̩':'ul','m̩':'um','əl':'ul'}
CON = {'θ':'th','ð':'th','ʃ':'sh','ʒ':'zh','tʃ':'ch','dʒ':'j','ŋ':'ng','j':'y','ɹ':'r','r':'r','ɡ':'g',
       'ɾ':'t','ʔ':'t','x':'kh','ɬ':'l'}

def en_ipa(word):
    out = subprocess.run(['espeak-ng', '-v', 'en-us', '-q', '--ipa', '--sep=_', word],
                         capture_output=True, text=True).stdout.strip()
    return [t for t in out.split('_') if t]

def en_sounds(word):
    """'exhausted' -> (['eg','zaws','tid'], 1)"""
    toks = en_ipa(word)
    units = []   # (text, is_vowel, stressed)
    for t in toks:
        stressed = 'ˈ' in t
        base = t.replace('ˈ', '').replace('ˌ', '').replace('ː', 'ː')
        if base in VOW: units.append([VOW[base], True, stressed])
        else:
            units.append([CON.get(base, base), False, stressed])
    vidx = [i for i, u in enumerate(units) if u[1]]
    if not vidx:
        return [''.join(u[0] for u in units)], 0
    # split consonants between vowels: 1 -> next syllable, 2+ -> first stays
    cuts = []
    for a, b in zip(vidx, vidx[1:]):
        n = b - a - 1
        cuts.append(a + 1 if n <= 1 else a + 2)
    bounds = [0] + cuts + [len(units)]
    syl, stress = [], 0
    for k in range(len(bounds) - 1):
        part = units[bounds[k]:bounds[k + 1]]
        txt = ''.join(u[0] for u in part)
        onset = any(not u[1] and u[0] for u in part[:1])
        if 'eye' in txt and onset:
            txt = txt.replace('eye', 'y')
        if any(u[2] for u in part): stress = k
        syl.append(txt)
    return syl, stress

def en_info(word):
    words = word.split(' ')
    syl_all, say_all, stress_w, stress_s = [], [], None, None
    for wi, w in enumerate(words):
        clean = re.sub(r'[^A-Za-z\-\']', '', w)
        written = EN_HYPH.inserted(clean.lower()).split('-') if clean else [w]
        say, st = en_sounds(clean or w)
        if wi: syl_all.append('/'); say_all.append('/')
        if len(written) == len(say): stress_w = len(syl_all) + st
        if stress_s is None: stress_s = len(say_all) + st
        syl_all += written
        say_all += say
    info = {'syl': syl_all, 'stress': stress_w if stress_w is not None else -1,
            'say': say_all, 'sayStress': stress_s}
    if word.lower() in EXAMPLES: info['ex'] = EXAMPLES[word.lower()]
    return info

# ---------- 3. Spanish: syllables, stress, sounds-like ----------
ES_VOW = 'aeiouáéíóúü'
STRONG = 'aeoáéóíú'
INSEP = {'pl','pr','bl','br','fl','fr','cl','cr','gl','gr','dr','tr','tl','kr','kl'}

def es_units(w):
    u, i = [], 0
    while i < len(w):
        two = w[i:i+2]
        if two in ('ch', 'll', 'rr'):
            u.append(two); i += 2; continue
        if two == 'qu' or (two == 'gu' and i + 2 < len(w) and w[i+2] in 'eéií'):
            u.append(two); i += 2; continue
        u.append(w[i]); i += 1
    return u

def is_v(unit, pos, units):
    if unit == 'y':
        return pos == len(units) - 1 and pos > 0     # final y works like a vowel (hoy, muy)
    return len(unit) == 1 and unit in ES_VOW

def es_syllables(word):
    w = word.lower()
    units = es_units(w)
    kinds = ['V' if is_v(x, i, units) else 'C' for i, x in enumerate(units)]
    # group vowels into nuclei (split two strong vowels, or an accented i/u)
    nuclei, i = [], 0
    while i < len(units):
        if kinds[i] == 'V':
            start = i
            while i + 1 < len(units) and kinds[i+1] == 'V':
                a, b = units[i], units[i+1]
                if (a in STRONG and b in STRONG) or a in 'íú' or b in 'íú' and a in STRONG:
                    break
                i += 1
            nuclei.append((start, i)); i += 1
        else:
            i += 1
    if not nuclei:
        return [word]
    cuts = []
    for (s1, e1), (s2, e2) in zip(nuclei, nuclei[1:]):
        cons = units[e1+1:s2]
        n = len(cons)
        if n == 0: cut = s2
        elif n == 1: cut = s2 - 1
        elif n == 2: cut = s2 - 2 if (cons[0] + cons[1]) in INSEP else s2 - 1
        elif n == 3: cut = s2 - 2 if (cons[1] + cons[2]) in INSEP else s2 - 1
        else: cut = s2 - 2
        cuts.append(cut)
    bounds = [0] + cuts + [len(units)]
    return [''.join(units[bounds[k]:bounds[k+1]]) for k in range(len(bounds) - 1)]

def es_stress(sy, word):
    for k, s in enumerate(sy):
        if any(c in 'áéíóú' for c in s):
            return k, 'The accent mark shows which part is loud.'
    if len(sy) == 1:
        return 0, 'One part only, so it is the loud part.'
    if word[-1].lower() in 'aeiouns':
        return len(sy) - 2, 'It ends in a vowel, n or s, so the second-to-last part is loud.'
    return len(sy) - 1, 'It ends in another consonant, so the last part is loud.'

def es_respell(word, first=True, prev=''):
    w = word.lower()
    out, i = '', 0
    while i < len(w):
        c, n2 = w[i], w[i+1] if i + 1 < len(w) else ''
        two = w[i:i+2]
        if two == 'll': out += 'y'; i += 2; continue
        if two == 'rr': out += 'rr'; i += 2; continue
        if two == 'ch': out += 'ch'; i += 2; continue
        if two == 'qu': out += 'k'; i += 2; continue
        if two == 'gu' and w[i+2:i+3] in ('e', 'i', 'é', 'í') and w[i+2:i+3]: out += 'g'; i += 2; continue
        if two == 'gü': out += 'gw'; i += 2; continue
        pair = {'ue':'weh','ua':'wah','ui':'wee','uo':'woh','ie':'yeh','ia':'yah','io':'yoh','iu':'yoo',
                'ai':'eye','ay':'eye','ei':'ay','ey':'ay','oi':'oy','oy':'oy','au':'ow','ié':'yeh','ió':'yoh',
                'iá':'yah','ué':'weh','uá':'wah'}
        if two in pair and not (i + 2 < len(w) and two[1] == 'y' and w[i+2] in ES_VOW):
            out += pair[two]; i += 2; continue
        if c in 'aá': out += 'ah'
        elif c in 'eé': out += 'eh'
        elif c in 'ií': out += 'ee'
        elif c in 'oó': out += 'oh'
        elif c in 'uúü': out += 'oo'
        elif c == 'ñ': out += 'ny'
        elif c == 'j': out += 'h'
        elif c == 'g' and n2 in 'eéií' and n2: out += 'h'
        elif c == 'c': out += 's' if n2 in 'eéií' and n2 else 'k'
        elif c == 'z': out += 's'
        elif c == 'h': out += ''
        elif c == 'v': out += 'b'
        elif c == 'x': out += 'ks'
        elif c == 'r' and i == 0 and (first or prev[-1:] in ('n', 'l', 's')): out += 'rr'
        else: out += c
        i += 1
    return out

def es_info(word):
    syl_all, say_all, stress, rule = [], [], -1, ''
    for wi, w in enumerate(word.split(' ')):
        sy = es_syllables(w)
        if wi: syl_all.append('/'); say_all.append('/')
        if len(sy) > 1 or len(w) > 3:      # the main word decides the loud part
            st, rule = es_stress(sy, w)
            stress = len(syl_all) + st
        syl_all += sy
        say_all += [es_respell(s, k == 0, sy[k-1] if k else '') for k, s in enumerate(sy)]
    return {'syl': syl_all, 'stress': stress, 'say': say_all, 'sayStress': stress, 'rule': rule}

# ---------- 4. Kannada: letter blocks (aksharas), roman, notes ----------
KN_C = {'ಕ':'k','ಖ':'kh','ಗ':'g','ಘ':'gh','ಙ':'ng','ಚ':'ch','ಛ':'chh','ಜ':'j','ಝ':'jh','ಞ':'ny','ಟ':'t','ಠ':'th',
        'ಡ':'d','ಢ':'dh','ಣ':'n','ತ':'t','ಥ':'th','ದ':'d','ಧ':'dh','ನ':'n','ಪ':'p','ಫ':'ph','ಬ':'b','ಭ':'bh',
        'ಮ':'m','ಯ':'y','ರ':'r','ಲ':'l','ವ':'v','ಶ':'sh','ಷ':'sh','ಸ':'s','ಹ':'h','ಳ':'l','ಱ':'r','ೞ':'l'}
KN_V = {'ಅ':'a','ಆ':'aa','ಇ':'i','ಈ':'ee','ಉ':'u','ಊ':'oo','ಋ':'ru','ಎ':'e','ಏ':'e','ಐ':'ai','ಒ':'o','ಓ':'o','ಔ':'au'}
KN_S = {'ಾ':'aa','ಿ':'i','ೀ':'ee','ು':'u','ೂ':'oo','ೃ':'ru','ೆ':'e','ೇ':'e','ೈ':'ai','ೊ':'o','ೋ':'o','ೌ':'au'}
VIRAMA, ANU, VIS = '್', 'ಂ', 'ಃ'

def kn_aksharas(word):
    out, cur = [], ''
    chars = list(word)
    i = 0
    while i < len(chars):
        c = chars[i]
        if c in KN_V:
            cur = c
            i += 1
        elif c in KN_C:
            cur = c; i += 1
            while i + 1 < len(chars) and chars[i] == VIRAMA and chars[i+1] in KN_C:
                cur += chars[i] + chars[i+1]; i += 2
            if i < len(chars) and chars[i] == VIRAMA:
                cur += VIRAMA; i += 1
            elif i < len(chars) and chars[i] in KN_S:
                cur += chars[i]; i += 1
        else:
            cur = c; i += 1
        while i < len(chars) and chars[i] in (ANU, VIS):
            cur += chars[i]; i += 1
        out.append(cur)
    return out

def kn_roman(ak, nxt):
    r, prev_c = '', False
    for j, c in enumerate(ak):
        if c in KN_C:
            r += ('w' if c == 'ವ' and prev_c else KN_C[c]); prev_c = True
            following = ak[j+1] if j + 1 < len(ak) else ''
            if following not in (VIRAMA,) and following not in KN_S:
                r += 'a'
        elif c in KN_V: r += KN_V[c]; prev_c = False
        elif c in KN_S: r += KN_S[c]; prev_c = False
        elif c == VIRAMA: prev_c = True
        elif c == ANU:
            n0 = nxt[0] if nxt else ''
            r += 'm' if (not n0 or n0 in 'ಪಫಬಭಮ') else 'n'
        elif c == VIS: r += 'h'
    r = r.replace('jny', 'jn')
    return r

def kn_info(word):
    aks, rom, notes = [], [], []
    for wi, w in enumerate(word.split(' ')):
        a = kn_aksharas(w)
        if wi: aks.append('/'); rom.append('/')
        for k, x in enumerate(a):
            aks.append(x)
            rom.append(kn_roman(x, a[k+1] if k + 1 < len(a) else ''))
    for x, r in zip(aks, rom):
        if x == '/': continue
        if x.count(VIRAMA) and not x.endswith(VIRAMA):
            parts = [p for p in re.split(VIRAMA, x)]
            first = parts[0]
            last_c = [c for c in x if c in KN_C][-1]
            if first == last_c:
                notes.append(f'{x} = {first} joined to itself, so say the sound twice: "{r}".')
            else:
                notes.append(f'{x} = letters joined together, said as one: "{r}".')
        elif x.endswith(VIRAMA):
            notes.append(f'{x} ends with no vowel: just "{r}".')
    longs = sorted({v for v in ('aa', 'ee', 'oo') if any(v in r for r in rom)})
    for v in longs:
        notes.append({'aa': 'aa = long "a", like in "father".', 'ee': 'ee = long "i", like in "see".',
                      'oo': 'oo = long "u", like in "moon".'}[v])
    seen, uniq = set(), []
    for n in notes:
        if n not in seen: seen.add(n); uniq.append(n)
    return {'syl': aks, 'say': rom, 'notes': uniq[:4]}

# ---------- 5. Build the info for every help word ----------
PRON = {'en': {}, 'kn': {}, 'es': {}}
for w in help_words['en']: PRON['en'][w] = en_info(w)
for w in help_words['es']: PRON['es'][w] = es_info(w)
for w in help_words['kn']: PRON['kn'][w] = kn_info(w)

# ---------- 6. Audio clips ----------
VOICE = {'en': ('en-us', 150, 105), 'kn': ('kn', 135, 95), 'es': ('es', 145, 100)}
TMP = '/tmp/qz_clip.wav'

def speak(lang, text, speed, letters=False):
    voice = VOICE[lang][0]
    args = ['espeak-ng', '-v', voice, '-s', str(speed), '-w', TMP]
    if letters:
        args += ['-m', f'<say-as interpret-as="characters">{text}</say-as>']
    else:
        args += [text]
    subprocess.run(args, check=True)
    with wave.open(TMP) as f:
        rate = f.getframerate()
        a = array.array('h', f.readframes(f.getnframes()))
    # trim silence at both ends
    th = 300
    s = next((i for i, v in enumerate(a) if abs(v) > th), 0)
    e = len(a) - next((i for i, v in enumerate(reversed(a)) if abs(v) > th), 0)
    pad = int(rate * 0.03)
    return a[max(0, s - pad):min(len(a), e + pad)], rate

AUDIO = {}
for lang in ('en', 'kn', 'es'):
    clips = []   # (key, text, speed, letters)
    voice, normal, slow = VOICE[lang]
    for w in sorted(help_words[lang]):
        clips.append((w, w, normal, False))
        clips.append((w + '|slow', w, slow, False))
    for w in sorted(speak_only[lang] - set(help_words[lang])):
        clips.append((w, w, normal, False))
    units = set()
    if lang == 'en':
        for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ':
            clips.append(('L:' + c, c.lower(), slow, True))
    else:
        for w in help_words[lang]:
            for u in PRON[lang][w]['syl']:
                if u != '/': units.add(u)
        for u in sorted(units):
            clips.append(('L:' + u, u, slow, False))
    big = array.array('h')
    rate = 22050
    gap = None
    amap = {}
    for key, text, speed, letters in clips:
        a, rate = speak(lang, text, speed, letters)
        if gap is None: gap = array.array('h', [0] * int(rate * 0.12))
        start = len(big) / rate
        big.extend(a)
        amap[key] = [round(start, 3), round(len(a) / rate, 3)]
        big.extend(gap)
    with wave.open('/tmp/qz_all.wav', 'w') as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(rate); f.writeframes(big.tobytes())
    out = os.path.join(ROOT, 'assets', f'audio-{lang}.mp3')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', '/tmp/qz_all.wav', '-ac', '1', '-ar', '22050',
                    '-b:a', '24k', '/tmp/qz_tmp.mp3'], check=True)
    os.replace('/tmp/qz_tmp.mp3', out)
    AUDIO[lang] = amap
    print(lang, len(clips), 'clips', round(len(big) / rate), 's', os.path.getsize(out) // 1024, 'KB')

with open(os.path.join(ROOT, 'data', 'pronounce.js'), 'w') as f:
    f.write('// ===== 3b. HOW TO SAY IT (made by build/make_audio.py, do not edit by hand) =====\n')
    f.write('// AUDIO_CLIPS: where each word is inside audio-en.mp3 / audio-kn.mp3 / audio-es.mp3 [start, length] in seconds\n')
    f.write('// PRONOUNCE: syllables, which part is loud, sounds-like, notes and examples\n')
    f.write('const AUDIO_CLIPS = ' + json.dumps(AUDIO, ensure_ascii=False, separators=(',', ':')) + ';\n')
    f.write('const PRONOUNCE = ' + json.dumps(PRON, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('pronounce.js done')
