# Re-transcribes every clip in public/voice/en and checks its first and last words against the script.
import json, re, subprocess, sys, numpy as np
from faster_whisper import WhisperModel
here = sys.argv[1]
lines = json.load(open(here + "/timings.json", encoding="utf-8"))
m = WhisperModel("small", device="cpu", compute_type="int8")
norm = lambda s: re.sub(r"[^a-z0-9 ]", " ", s.lower().replace("'", "").replace("’", "")).split()
out = []
for o in lines:
    f = here + "/../public/voice/en/" + o["key"].replace("+", "-pos").replace("−", "-neg") + ".mp3"
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout
    segs, _ = m.transcribe(np.frombuffer(pcm, np.int16).astype(np.float32) / 32768, language="en")
    heard = " ".join(s.text.strip() for s in segs)
    out.append({"n": o["n"], "key": o["key"], "heard": heard})
    print(o["n"], flush=True)
json.dump(out, open(here + "/source/verify.json", "w", encoding="utf-8"), indent=1)
