"""
Build-time voice generation for SE Exam Reels.

  python scripts/make_audio.py                  # all reels in scripts/reels.json
  python scripts/make_audio.py --unit 1 --reel 1
  python scripts/make_audio.py --pron-test      # audio-review/pronunciation-check.mp3

Needs: ffmpeg on PATH, `pip install edge-tts`. Run `node scripts/export-scripts.ts` first
(`npm run audio` does both).

Output per reel (public/audio/uN/rNN):
  rNN.mp3   mono, even loudness, natural pauses
  rNN.json  word timings for captions + loudness envelope for mouth movement

Every line is cached in scripts/.audio-cache by (voice, rate, pitch, spoken text),
so only changed lines are generated again.

Voices: Chai Sir = en-IN-PrabhatNeural, Toasty = en-IN-NeerjaExpressiveNeural
(falls back to en-IN-NeerjaNeural). If edge-tts fails, Kokoro-82M is tried when installed.
"""
import argparse
import array
import asyncio
import hashlib
import time
import json
import math
import os
import re
import subprocess
import sys
import wave

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, "scripts", ".audio-cache")
SR = 24000  # sample rate used throughout
ENV_RATE = 25  # envelope frames per second

VOICES = {
    "C": {"voice": "en-IN-PrabhatNeural", "rate": "+12%", "pitch": "-2Hz", "kokoro": "im_nicola"},
    "T": {"voice": "en-IN-NeerjaExpressiveNeural", "alt": "en-IN-NeerjaNeural", "rate": "+10%", "pitch": "+10Hz", "kokoro": "if_sara"},
}
GAP_SAME = 0.24  # pause between two lines by the same speaker
GAP_SWITCH = 0.36  # pause when the other character answers
LEAD = 0.18  # silence at the very start

with open(os.path.join(ROOT, "scripts", "pronunciations.json"), encoding="utf8") as f:
    PRON = {k: v for k, v in json.load(f).items() if not k.startswith("_")}


def spoken_tokens(words):
    """Map display words to spoken text. Returns (spoken_text, owner) where owner[i] is the
    display-word index that produced character i of spoken_text."""
    parts, owner = [], []
    for wi, w in enumerate(words):
        m = re.match(r"^([\"'(]*)(.*?)([\"').,!?;:]*)$", w)
        pre, core, post = m.group(1), m.group(2), m.group(3)
        say = PRON.get(core)
        if say is None:
            # also try possessive "XP's"
            base = re.sub(r"'s$", "", core)
            say = PRON[base] + "'s" if base in PRON and base != core else core
        token = pre + say + post
        if parts:
            parts.append(" ")
            owner.append(wi)
        parts.append(token)
        owner.extend([wi] * len(token))
    return "".join(parts), owner


def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())


def align(words, spoken, owner, boundaries):
    """Give every display word a (start, end) from TTS word boundaries."""
    n = len(words)
    times = [None] * n
    lower = spoken.lower()
    cursor = 0
    for b in boundaries:
        t = b["text"].strip()
        key = t.lower()
        pos = lower.find(key, cursor) if key else -1
        if pos < 0:
            # tolerate punctuation differences: search on the first letters
            k2 = norm(t)[:3]
            pos = -1
            for j in range(cursor, len(lower)):
                if norm(lower[j:j + 8]).startswith(k2) and k2:
                    pos = j
                    break
        if pos < 0:
            continue
        wi = owner[min(pos, len(owner) - 1)]
        s, e = b["start"], b["end"]
        if times[wi] is None:
            times[wi] = [s, e]
        else:
            times[wi][1] = max(times[wi][1], e)
        cursor = pos + max(1, len(key))
    # fill gaps by interpolation
    for i in range(n):
        if times[i] is None:
            prev_end = next((times[j][1] for j in range(i - 1, -1, -1) if times[j]), 0.0)
            nxt = next((times[j][0] for j in range(i + 1, n) if times[j]), prev_end + 0.3)
            times[i] = [prev_end, max(prev_end + 0.05, min(nxt, prev_end + 0.3))]
    return times


# ---------------------------------------------------------------- TTS engines
async def edge_line(text, cfg, voice):
    import edge_tts

    com = edge_tts.Communicate(text, voice, rate=cfg["rate"], pitch=cfg["pitch"], boundary="WordBoundary")
    audio = bytearray()
    bounds = []
    async for ch in com.stream():
        if ch["type"] == "audio":
            audio.extend(ch["data"])
        elif ch["type"] == "WordBoundary":
            s = ch["offset"] / 1e7
            bounds.append({"text": ch["text"], "start": s, "end": s + ch["duration"] / 1e7})
    if not audio or not bounds:
        raise RuntimeError("edge-tts returned no audio or no word boundaries")
    return bytes(audio), bounds


def kokoro_line(text, cfg):
    """Fallback: local Kokoro-82M. Word timings are spread evenly (Kokoro gives none)."""
    from kokoro import KPipeline  # type: ignore
    import numpy as np  # type: ignore

    pipe = KPipeline(lang_code="b" if cfg["kokoro"].startswith("b") else "a")
    chunks = [a for _, _, a in pipe(text, voice=cfg["kokoro"])]
    audio = np.concatenate(chunks)
    pcm = (np.clip(audio, -1, 1) * 32767).astype("<i2").tobytes()
    dur = len(audio) / 24000
    words = text.split()
    step = dur / max(1, len(words))
    bounds = [{"text": w, "start": i * step, "end": (i + 0.9) * step} for i, w in enumerate(words)]
    return ("wav", pcm), bounds


def synth(speaker, spoken):
    """Return (path_to_wav_24k_mono, boundaries) using the cache."""
    cfg = VOICES[speaker]
    key = hashlib.sha1(f"{cfg['voice']}|{cfg['rate']}|{cfg['pitch']}|{spoken}".encode()).hexdigest()[:20]
    wav_path = os.path.join(CACHE, key + ".wav")
    meta_path = os.path.join(CACHE, key + ".json")
    if os.path.exists(wav_path) and os.path.exists(meta_path):
        with open(meta_path, encoding="utf8") as f:
            return wav_path, json.load(f), True
    os.makedirs(CACHE, exist_ok=True)
    last_err = None
    for voice in [cfg["voice"], cfg.get("alt")]:
        if not voice:
            continue
        for attempt in range(3):
            try:
                mp3, bounds = asyncio.run(edge_line(spoken, cfg, voice))
                tmp = wav_path + ".mp3"
                with open(tmp, "wb") as f:
                    f.write(mp3)
                ffmpeg(["-i", tmp, "-ac", "1", "-ar", str(SR), "-sample_fmt", "s16", wav_path])
                os.remove(tmp)
                with open(meta_path, "w", encoding="utf8") as f:
                    json.dump(bounds, f)
                return wav_path, bounds, False
            except Exception as e:  # network hiccup, voice missing, rate limit
                last_err = e
                time.sleep(3 * (attempt + 1))  # back off before retrying
    try:
        (_, pcm), bounds = kokoro_line(spoken, cfg)
        write_wav(wav_path, array.array("h", pcm), 24000)
        if SR != 24000:
            raise RuntimeError("resample needed")
        with open(meta_path, "w", encoding="utf8") as f:
            json.dump(bounds, f)
        print("  (used Kokoro fallback)")
        return wav_path, bounds, False
    except Exception as e2:
        raise RuntimeError(f"TTS failed. edge-tts: {last_err}; kokoro: {e2}")


# ---------------------------------------------------------------- audio helpers
def ffmpeg(args):
    r = subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *args], capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError("ffmpeg failed: " + r.stderr)


def read_wav(path):
    with wave.open(path, "rb") as w:
        assert w.getnchannels() == 1 and w.getsampwidth() == 2, path
        data = array.array("h", w.readframes(w.getnframes()))
        return data, w.getframerate()


def write_wav(path, samples, rate=SR):
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes(samples.tobytes())


def rms(samples):
    if not samples:
        return 0.0
    return math.sqrt(sum(s * s for s in samples) / len(samples))


def trim(samples, bounds):
    """Cut leading/trailing silence, keep a little air. Returns (samples, shift_seconds)."""
    thr = 500
    win = int(SR * 0.01)
    first, last = 0, len(samples)
    for i in range(0, len(samples) - win, win):
        if max(abs(x) for x in samples[i:i + win]) > thr:
            first = i
            break
    for i in range(len(samples) - win, 0, -win):
        if max(abs(x) for x in samples[i:i + win]) > thr:
            last = i + win
            break
    # never cut into a word
    if bounds:
        first = min(first, int(bounds[0]["start"] * SR))
        last = max(last, int(bounds[-1]["end"] * SR))
    first = max(0, first - int(SR * 0.04))
    last = min(len(samples), last + int(SR * 0.08))
    return samples[first:last], first / SR


def level(samples, target_rms=3600.0):
    """Even loudness: scale speech to the same RMS, with a soft peak limit."""
    voiced = [s for s in samples if abs(s) > 400]
    r = rms(voiced) or 1.0
    g = min(4.0, target_rms / r)
    peak = max((abs(s) for s in samples), default=1) or 1
    g = min(g, 30000 / peak)
    return array.array("h", (int(max(-32767, min(32767, s * g))) for s in samples))


def envelope(samples):
    hop = SR // ENV_RATE
    vals = [rms(samples[i:i + hop]) for i in range(0, len(samples), hop)]
    srt = sorted(vals)
    ref = srt[int(len(srt) * 0.95)] if srt else 1
    ref = ref or 1
    return "".join(str(min(9, int(9 * v / ref + 0.3))) if v > 250 else "0" for v in vals)


# ---------------------------------------------------------------- reels
def build_reel(reel):
    out = os.path.join(ROOT, reel["out"])
    os.makedirs(os.path.dirname(out), exist_ok=True)
    full = array.array("h", [0] * int(SR * LEAD))
    lines_json, text_json = [], []
    prev = None
    made = 0
    for line in reel["lines"]:
        words = line["words"]
        spoken, owner = spoken_tokens(words)
        wav_path, bounds, cached = synth(line["s"], spoken)
        made += 0 if cached else 1
        samples, _ = read_wav(wav_path)
        samples, shift = trim(samples, bounds)
        samples = level(samples)
        bounds = [{**b, "start": b["start"] - shift, "end": b["end"] - shift} for b in bounds]
        times = align(words, spoken, owner, bounds)
        if prev is not None:
            gap = GAP_SAME if prev == line["s"] else GAP_SWITCH
            full.extend([0] * int(SR * gap))
        start = len(full) / SR
        full.extend(samples)
        end = len(full) / SR
        lines_json.append({
            "s": line["s"],
            "start": round(start, 3),
            "end": round(end, 3),
            "words": [[round(start + a, 3), round(start + b, 3)] for a, b in times],
        })
        text_json.append(" ".join(words))
        prev = line["s"]
    full.extend([0] * int(SR * 0.35))
    tmp = out + ".tmp.wav"
    write_wav(tmp, full)
    # Final even loudness for the whole file, mono, compressed.
    ffmpeg(["-i", tmp, "-af", "loudnorm=I=-16:TP=-1.5:LRA=9", "-ar", str(SR), "-ac", "1", "-codec:a", "libmp3lame", "-b:a", "32k", out + ".mp3"])
    os.remove(tmp)
    timing = {"v": 1, "dur": round(len(full) / SR, 3), "text": text_json, "lines": lines_json, "env": envelope(full)}
    with open(out + ".json", "w", encoding="utf8") as f:
        json.dump(timing, f, separators=(",", ":"))
    kb = os.path.getsize(out + ".mp3") // 1024
    print(f"  U{reel['unit']} reel {reel['reel']:>2} ({reel['topic']}): {timing['dur']:.1f}s, {kb} KB, {made} new line(s)")


def pron_test():
    os.makedirs(os.path.join(ROOT, "audio-review"), exist_ok=True)
    terms = [k for k in PRON]
    full = array.array("h")
    for sp in ("C", "T"):
        for t in terms:
            spoken, _ = spoken_tokens(["The", "word", "is", t + "."])
            wav_path, _, _ = synth(sp, spoken)
            s, _ = read_wav(wav_path)
            full.extend(level(s))
            full.extend([0] * int(SR * 0.3))
    tmp = os.path.join(ROOT, "audio-review", "p.wav")
    write_wav(tmp, full)
    dst = os.path.join(ROOT, "audio-review", "pronunciation-check.mp3")
    ffmpeg(["-i", tmp, "-ac", "1", "-b:a", "64k", dst])
    os.remove(tmp)
    print("Wrote", dst, "— order:", ", ".join(terms), "(Chai Sir first, then Toasty)")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--unit", type=int)
    ap.add_argument("--reel", type=int)
    ap.add_argument("--pron-test", action="store_true")
    a = ap.parse_args()
    if a.pron_test:
        return pron_test()
    with open(os.path.join(ROOT, "scripts", "reels.json"), encoding="utf8") as f:
        reels = json.load(f)
    reels = [r for r in reels if (a.unit is None or r["unit"] == a.unit) and (a.reel is None or r["reel"] == a.reel)]
    if not reels:
        sys.exit("No reels matched. Run: node scripts/export-scripts.ts")
    print(f"Generating {len(reels)} reel(s)...")
    for r in reels:
        build_reel(r)
    for u in sorted({r["unit"] for r in reels}):
        write_index(u)


def write_index(unit):
    """public/audio/uN/index.json lists the reels that have audio, so the app never asks for a missing file."""
    d = os.path.join(ROOT, "public", "audio", f"u{unit}")
    have = sorted(f[:-5] for f in os.listdir(d) if re.match(r"^r\d\d\.json$", f) and os.path.exists(os.path.join(d, f[:-5] + ".mp3")))
    with open(os.path.join(d, "index.json"), "w", encoding="utf8") as f:
        json.dump({"reels": have}, f)
    print(f"  index: unit {unit} has audio for {len(have)} reel(s)")


if __name__ == "__main__":
    main()
