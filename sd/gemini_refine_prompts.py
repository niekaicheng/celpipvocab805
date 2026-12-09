"""Use the Gemini API to rewrite vocab-image prompts into concrete, drawable scenes.

Reads  prompts_v3_vocab_new.json  (683 new-word images for index_v3.html)
Writes prompts_v3_vocab_gemini.json  (only the words you asked for, prompts rewritten)
Cache  gemini_cache.json  (word -> scene; re-runs never pay twice for the same word)
Backup image2/vocab_before_gemini/  (the current picture of each rewritten word, before it is redrawn)

  python gemini_refine_prompts.py                          # all 683 words
  python gemini_refine_prompts.py obsolescence,inference   # just these words
  python gemini_refine_prompts.py --redo inference         # ignore the cache for these

The API key is read from the GEMINI_API_KEY environment variable and never written to disk.
Standard library only, so the ComfyUI venv Python can run it.
"""
import argparse, json, os, shutil, sys, time, urllib.request, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "prompts_v3_vocab_new.json")
OUT = os.path.join(HERE, "prompts_v3_vocab_gemini.json")
CACHE = os.path.join(HERE, "gemini_cache.json")
IMG = os.path.normpath(os.path.join(HERE, "..", "image2"))
BACKUP = os.path.join(IMG, "vocab_before_gemini")   # old pictures are kept here for comparison
DEFAULT_MODEL = "gemini-3.5-flash-lite"   # cheap, high-volume; change with --model
BATCH = 25

STYLE = ("painterly concept art illustration, thick visible brushstrokes, hand-painted textures, "
         "warm and cool balanced palette, clear single focal subject, simple readable composition, "
         "graphic-novel storytelling")

INSTRUCTIONS = """You write prompts for an SDXL image model that illustrates English vocabulary cards.
For each item you get: the word, its Chinese meaning, and an example sentence.
Write ONE concrete visual scene (English, 20-40 words) that makes the meaning of the word obvious
in a single still picture, staying close to the example sentence's situation.
Rules:
- Modern day (2020s). Describe who (age, look, clothing), what they are doing, where, and the light.
- Abstract words: show a clear situation or visual metaphor a viewer would instantly read.
- No text, letters, numbers, signs, logos, speech bubbles, screens with writing.
- No real people, brands, or copyrighted characters. Nothing violent, gory or sexual.
- Do not add style words (the style is added later). Do not start with "An illustration of".
Return a JSON array, same order as the input: [{"file": "...", "scene": "..."}]"""


def call_gemini(key, model, items):
    payload = [{"file": i["file"], "word": i["note"], "meaning": i.get("meaning", ""),
                "example": i.get("example", "")} for i in items]
    body = {
        "systemInstruction": {"parts": [{"text": INSTRUCTIONS}]},
        "contents": [{"role": "user", "parts": [{"text": json.dumps(payload, ensure_ascii=False)}]}],
        "generationConfig": {"responseMimeType": "application/json"},
    }
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    req = urllib.request.Request(url, data=json.dumps(body).encode("utf-8"),
                                 headers={"Content-Type": "application/json", "x-goog-api-key": key})
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                data = json.load(r)
            text = "".join(p.get("text", "") for p in data["candidates"][0]["content"]["parts"])
            out = json.loads(text)
            return {o["file"]: o["scene"].strip() for o in out if o.get("scene")}
        except urllib.error.HTTPError as e:
            msg = e.read().decode("utf-8", "replace")[:300]
            if e.code in (429, 500, 502, 503, 504):
                wait = 10 * (attempt + 1)
                print(f"  HTTP {e.code}, retrying in {wait}s ...", flush=True)
                time.sleep(wait)
                continue
            sys.exit(f"Gemini error HTTP {e.code}: {msg}")
        except (KeyError, IndexError, ValueError) as e:
            print(f"  could not read the answer ({e}), retrying ...", flush=True)
            time.sleep(5)
    sys.exit("Gemini kept failing; try again later or with a smaller batch (--batch 10).")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("words", nargs="?", help="comma-separated words (default: all)")
    ap.add_argument("--redo", help="comma-separated words to rewrite again even if cached")
    ap.add_argument("--model", default=DEFAULT_MODEL)
    ap.add_argument("--batch", type=int, default=BATCH)
    a = ap.parse_args()

    key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not key:
        sys.exit("Set GEMINI_API_KEY first (the .bat asks for it).")

    items = json.load(open(SRC, encoding="utf-8"))
    by_word = {i["note"].lower(): i for i in items}
    if a.words:
        wanted = [w.strip().lower() for w in a.words.split(",") if w.strip()]
        missing = [w for w in wanted if w not in by_word]
        if missing:
            print("Not in the new-word list (skipped):", ", ".join(missing))
        items = [by_word[w] for w in wanted if w in by_word]
    if not items:
        sys.exit("Nothing to do.")

    cache = json.load(open(CACHE, encoding="utf-8")) if os.path.exists(CACHE) else {}
    redo = {w.strip().lower() for w in (a.redo or "").split(",") if w.strip()}
    todo = [i for i in items if i["file"] not in cache or i["note"].lower() in redo]
    print(f"{len(items)} word(s) selected, {len(todo)} to send to {a.model}")

    for s in range(0, len(todo), a.batch):
        chunk = todo[s:s + a.batch]
        print(f"[{s + len(chunk)}/{len(todo)}] {chunk[0]['note']} ... {chunk[-1]['note']}", flush=True)
        cache.update(call_gemini(key, a.model, chunk))
        json.dump(cache, open(CACHE, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

    out = []
    for i in items:
        scene = cache.get(i["file"])
        if not scene:
            print("  no scene for", i["note"], "- kept the old prompt")
            continue
        j = dict(i)
        j["prompt"] = f"(modern day 2020s:1.1), {scene}, {STYLE}"
        out.append(j)
        old = os.path.join(IMG, i["file"])
        keep = os.path.join(BACKUP, os.path.basename(i["file"]))
        if os.path.exists(old) and not os.path.exists(keep):
            os.makedirs(BACKUP, exist_ok=True)
            shutil.copy2(old, keep)
    json.dump(out, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"Wrote {len(out)} prompt(s) to {os.path.basename(OUT)}")


if __name__ == "__main__":
    main()
