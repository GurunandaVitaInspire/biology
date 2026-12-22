# Transcribe the full Hindi recording with word-level timestamps.
import json, os, sys, subprocess
import numpy as np
from faster_whisper import WhisperModel
sys.stdout.reconfigure(encoding="utf-8")  # a Windows console cannot print Hindi otherwise
src, out = sys.argv[1], sys.argv[2]
# a fresh transcript replaces the first pass that retranscribe.py keeps
first = os.path.join(os.path.dirname(out), "words-first.json")
if os.path.exists(first):
    os.remove(first)
try:
    m = WhisperModel("large-v3-turbo", device="cuda", compute_type="float16"); dev = "cuda"
except Exception:
    m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=16); dev = "cpu"
print("device", dev, flush=True)
# decode with ffmpeg: the installed PyAV does not match faster-whisper
pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
audio = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0
segs, _ = m.transcribe(audio, language="hi", word_timestamps=True, vad_filter=False, beam_size=5)
words = []
for s in segs:
    for w in s.words:
        words.append({"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)})
    print(round(s.end), s.text[:60], flush=True)
json.dump(words, open(out, "w", encoding="utf-8"))
print("done", len(words))
