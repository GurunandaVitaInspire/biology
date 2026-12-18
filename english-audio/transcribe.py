# Transcribe the full English recording with word-level timestamps.
import json, sys, subprocess
import numpy as np
from faster_whisper import WhisperModel
src, out = sys.argv[1], sys.argv[2]
try:
    m = WhisperModel("small", device="cuda", compute_type="float16"); dev = "cuda"
except Exception:
    m = WhisperModel("small", device="cpu", compute_type="int8"); dev = "cpu"
print("device", dev, flush=True)
# decode with ffmpeg: the installed PyAV does not match faster-whisper
pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
audio = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0
segs, info = m.transcribe(audio, language="en", word_timestamps=True, vad_filter=False, beam_size=5)
words = []
for s in segs:
    for w in s.words:
        words.append({"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)})
    print(round(s.end), s.text[:60], flush=True)
json.dump(words, open(out, "w", encoding="utf-8"))
print("done", len(words))
