"""v3 story pictures drawn ON TOP of the chosen place plates (image-to-image), so every
scene at the same place looks like the same place. Characters come from the text prompt.

  python batch_plate.py --sample            # one test picture per shot type -> image2/_plate_sample/
  python batch_plate.py                     # all 507 story pictures -> image2/ (resumes)
  python batch_plate.py --only story_p2_s77.jpg,story_p9_s11.jpg
  python batch_plate.py --sample --denoise 0.75  # lower = closer to the set, higher = freer

Plates:  image2/places/<place>_<a|b>.jpg, with a/b taken from places_pick.json
Backup:  a story picture that already exists is copied to image2/_story_textonly/ first.
Never touches ../images (the original version).
"""
import argparse, hashlib, io, json, os, random, shutil, sys, time, urllib.parse, urllib.request, uuid

SERVER = "http://127.0.0.1:8188"
CHECKPOINT = "sdxl_lightning_8step.safetensors"
W, H = 1344, 768
STEPS, CFG = 8, 1.0
HERE = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.normpath(os.path.join(HERE, "..", "image2"))
PROMPTS = os.path.join(HERE, "prompts_v3_story_plate.json")
PICKS = os.path.join(HERE, "places_pick.json")
DONE = os.path.join(HERE, "plate_done.json")          # written by the first version (file names only)
DONE2 = os.path.join(HERE, "plate_done2.json")        # file -> signature of the prompt it was drawn with
OLD_SIG = os.path.join(HERE, "plate_sig_old.json")    # signatures of the first version's prompts
PREV = os.path.join(IMG, "_story_prev")               # a picture that gets redrawn is kept here first
BACKUP = os.path.join(IMG, "_story_textonly")
SAMPLE = os.path.join(IMG, "_plate_sample")
UPLOAD_NAME = "v3plate_tmp.png"


def http(path, data=None, headers=None):
    req = urllib.request.Request(SERVER + path, data=data, headers=headers or ({"Content-Type": "application/json"} if data else {}))
    with urllib.request.urlopen(req, timeout=600) as r:
        return r.read()


def upload(png_bytes):
    b = uuid.uuid4().hex
    body = (f"--{b}\r\nContent-Disposition: form-data; name=\"overwrite\"\r\n\r\ntrue\r\n"
            f"--{b}\r\nContent-Disposition: form-data; name=\"image\"; filename=\"{UPLOAD_NAME}\"\r\n"
            f"Content-Type: image/png\r\n\r\n").encode() + png_bytes + f"\r\n--{b}--\r\n".encode()
    r = json.loads(http("/upload/image", body, {"Content-Type": f"multipart/form-data; boundary={b}"}))
    return r["name"]


def sig(it):
    z = it.get("zoom") if it.get("shot") in ("wide", "close", "insert", "mwide") else None
    parts = [it["prompt"], it["negative"], it.get("place"), it.get("denoise"), z]
    if it.get("reroll"):
        parts.append(it["reroll"])           # "🎲 换一版" in storyboard.html
    return hashlib.md5(json.dumps(parts, ensure_ascii=False).encode()).hexdigest()[:12]


def plate_crop(path, seed, zoom, w=W, h=H):
    """Same set, different camera each time: wide shots keep most of the set, medium shots a corner
    of it, close-ups and inserts only a small patch (it becomes the soft background)."""
    from PIL import Image
    im = Image.open(path).convert("RGB").resize((W, H))
    rnd = random.Random(seed)
    z = rnd.uniform(*zoom)
    ch = int(H * z); cw = min(W, int(ch * w / h))
    x, y = rnd.randint(0, W - cw), rnd.randint(0, H - ch)
    buf = io.BytesIO()
    im.crop((x, y, x + cw, y + ch)).resize((w, h), Image.LANCZOS).save(buf, "PNG")
    return buf.getvalue()


def workflow(item, seed, image_name, denoise):
    g = {
        "4": {"class_type": "CheckpointLoaderSimple", "inputs": {"ckpt_name": CHECKPOINT}},
        "6": {"class_type": "CLIPTextEncode", "inputs": {"text": item["prompt"], "clip": ["4", 1]}},
        "7": {"class_type": "CLIPTextEncode", "inputs": {"text": item["negative"], "clip": ["4", 1]}},
        "3": {"class_type": "KSampler", "inputs": {"seed": seed, "steps": STEPS, "cfg": CFG, "sampler_name": "euler",
              "scheduler": "sgm_uniform", "denoise": denoise, "model": ["4", 0], "positive": ["6", 0], "negative": ["7", 0]}},
        "8": {"class_type": "VAEDecode", "inputs": {"samples": ["3", 0], "vae": ["4", 2]}},
        "9": {"class_type": "SaveImage", "inputs": {"filename_prefix": "maple_plate", "images": ["8", 0]}},
    }
    if image_name:
        g["10"] = {"class_type": "LoadImage", "inputs": {"image": image_name}}
        g["11"] = {"class_type": "VAEEncode", "inputs": {"pixels": ["10", 0], "vae": ["4", 2]}}
        g["3"]["inputs"]["latent_image"] = ["11", 0]
    else:
        g["5"] = {"class_type": "EmptyLatentImage", "inputs": {"width": item.get("width", W), "height": item.get("height", H), "batch_size": 1}}
        g["3"]["inputs"]["latent_image"] = ["5", 0]
        g["3"]["inputs"]["denoise"] = 1.0
    return g


def run(g):
    pid = json.loads(http("/prompt", json.dumps({"prompt": g, "client_id": str(uuid.uuid4())}).encode()))["prompt_id"]
    while True:
        time.sleep(1.5)
        hist = json.loads(http("/history/" + pid))
        if pid in hist:
            e = hist[pid]
            if e.get("status", {}).get("status_str") == "error":
                raise RuntimeError(json.dumps(e["status"].get("messages", []))[:800])
            im = e["outputs"]["9"]["images"][0]
            q = urllib.parse.urlencode({"filename": im["filename"], "subfolder": im["subfolder"], "type": im["type"]})
            return http("/view?" + q)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--sample", action="store_true", help="one picture per place into image2/_plate_sample")
    ap.add_argument("--only", help="comma-separated story file names")
    ap.add_argument("--denoise", type=float, help="override strength (0.5 = keep plate, 0.85 = mostly new)")
    ap.add_argument("--redo", action="store_true", help="redraw even if already done")
    ap.add_argument("--prompts", help="another prompt list, e.g. prompts_v3_vocab_story.json")
    a = ap.parse_args()
    try:
        http("/system_stats")
    except Exception:
        sys.exit("ComfyUI is not running at 127.0.0.1:8188.")
    from PIL import Image
    prompts = os.path.join(HERE, a.prompts) if a.prompts else PROMPTS
    items = json.load(open(prompts, encoding="utf-8"))
    global DONE2
    if a.prompts:
        DONE2 = os.path.join(HERE, os.path.splitext(os.path.basename(a.prompts))[0] + "_done.json")
    picks = json.load(open(PICKS, encoding="utf-8"))
    done = json.load(open(DONE2, encoding="utf-8")) if os.path.exists(DONE2) else {}
    if not a.prompts and os.path.exists(DONE) and os.path.exists(OLD_SIG):   # pictures drawn by the first version
        old = json.load(open(OLD_SIG, encoding="utf-8"))
        for f in json.load(open(DONE, encoding="utf-8")):
            done.setdefault(f, old.get(f, ""))
    final = os.path.join(IMG, "places", "final")
    os.makedirs(final, exist_ok=True)
    for pid, v in picks.items():          # the chosen version of every set, used by the map in index_v3.html
        src = os.path.join(IMG, "places", f"{pid}_{v}.jpg")
        if os.path.exists(src):
            shutil.copy2(src, os.path.join(final, f"{pid}.jpg"))

    if a.sample:
        seen, todo = set(), []
        for i in items:
            if i.get("place") and i.get("shot") and i["shot"] not in seen:
                seen.add(i["shot"]); todo.append(i)
        outdir = SAMPLE
    else:
        todo = items
        if a.only:
            want = {x.strip() for x in a.only.split(",") if x.strip()}
            todo = [i for i in items if i["file"] in want]
        elif not a.redo:
            todo = [i for i in items if done.get(i["file"]) != sig(i)]
            redo = sum(1 for i in todo if i["file"] in done)
            if redo:
                print(f"{redo} picture(s) already drawn get a new shot (wide / close-up / insert) and are redrawn")
        outdir = IMG
    print(f"{len(todo)} picture(s) -> {outdir}")
    for n, it in enumerate(todo, 1):
        t = time.time()
        place = it.get("place")
        name = None
        if place:
            plate = os.path.join(IMG, "places", f"{place}_{picks.get(place, 'a')}.jpg")
            if not os.path.exists(plate):
                print(f"   missing plate {plate} - run 11_generate_places.bat first"); continue
            name = upload(plate_crop(plate, it["seed"], it.get("zoom") or ([0.5, 0.7] if it.get("char", True) else [0.78, 1.0]),
                                     it.get("width", W), it.get("height", H)))
        d = a.denoise or it.get("denoise", 0.82)
        print(f"[{n}/{len(todo)}] {it['file']}  {it.get('shot', '')} @{place or 'text-only'}  denoise={d if place else 1.0}", flush=True)
        try:
            png = run(workflow(it, it["seed"], name, d))
        except Exception as e:
            print("   failed:", e); continue
        out = os.path.join(outdir, it["file"])
        os.makedirs(os.path.dirname(out), exist_ok=True)
        if outdir == IMG and os.path.exists(out):
            keep = os.path.join(PREV if it["file"] in done else BACKUP, it["file"])
            os.makedirs(os.path.dirname(keep), exist_ok=True)   # e.g. _story_textonly/vocab/
            if not os.path.exists(keep):
                shutil.copy2(out, keep)
        Image.open(io.BytesIO(png)).convert("RGB").save(out, "JPEG", quality=92)
        if outdir == IMG:
            done[it["file"]] = sig(it)
            json.dump(done, open(DONE2, "w", encoding="utf-8"), indent=0)
        print(f"   saved in {time.time() - t:.0f}s")
    print("Done.")


if __name__ == "__main__":
    main()
