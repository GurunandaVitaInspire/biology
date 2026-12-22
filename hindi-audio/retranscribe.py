# Re-transcribes only the stretches the first pass skipped or looped on (source/redo.json, [start, end] in seconds),
# each on its own so the recogniser cannot carry a loop from one piece into the next, then swaps them into words.json.
# The first-pass words are kept in source/words-first.json.
import json, os, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
sys.stdout.reconfigure(encoding="utf-8")  # a Windows console cannot print Hindi otherwise
src = os.path.join(os.path.dirname(__file__), "source")
pieces = json.load(open(os.path.join(src, "redo.json")))
first = os.path.join(src, "words-first.json")
if not os.path.exists(first):
    os.replace(os.path.join(src, "words.json"), first)
words = json.load(open(first, encoding="utf-8"))
m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=16)
pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(src, "full.mp3"), "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
audio = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0
redo = []
for a, b in pieces:
    segs, _ = m.transcribe(audio[int(a * 16000):int(b * 16000)], language="hi", word_timestamps=True, vad_filter=False, beam_size=5, condition_on_previous_text=False)
    got = [{"w": w.word.strip(), "s": round(a + w.start, 2), "e": round(a + w.end, 2)} for s in segs for w in s.words]
    redo += got
    print(round(a), round(b), len(got), " ".join(w["w"] for w in got)[:70], flush=True)
inside = lambda t: any(a <= t < b for a, b in pieces)
out = sorted([w for w in words if not inside(w["s"])] + redo, key=lambda w: w["s"])
json.dump(out, open(os.path.join(src, "words.json"), "w", encoding="utf-8"))
print("done", len(words), "->", len(out))
