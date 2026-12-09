"""Maple Harbour batch illustration generator (ComfyUI API).

Usage:
  python batch_generate.py prompts_01.json              # generate everything that is missing
  python batch_generate.py prompts_01.json --only story_25_s1.jpg
  python batch_generate.py prompts_01.json --overwrite   # redo existing images
  python batch_generate.py prompts_01.json --new-seed    # random seed (try another version)
  python batch_generate.py prompts_v3.json --out image2  # save into another folder (v3 story)

ComfyUI must already be running (2_start_comfyui.bat).
Images are saved as JPG into the "images" folder next to this "sd" folder.
"""
import argparse, io, json, os, random, sys, time, urllib.error, urllib.parse, urllib.request, uuid

SERVER = "http://127.0.0.1:8188"
CHECKPOINT = "sdxl_lightning_8step.safetensors"
WIDTH, HEIGHT = 1344, 768   # 16:9, same shape as the existing page images
STEPS, CFG = 8, 1.0         # SDXL-Lightning 8-step settings
HERE = os.path.dirname(os.path.abspath(__file__))
IMAGES = os.path.normpath(os.path.join(HERE, "..", "images"))


def http(path, data=None):
    req = urllib.request.Request(SERVER + path, data=data,
                                 headers={"Content-Type": "application/json"} if data else {})
    with urllib.request.urlopen(req, timeout=600) as r:
        return r.read()


def workflow(prompt, negative, seed, width=WIDTH, height=HEIGHT):
    return {
        "4": {"class_type": "CheckpointLoaderSimple", "inputs": {"ckpt_name": CHECKPOINT}},
        "6": {"class_type": "CLIPTextEncode", "inputs": {"text": prompt, "clip": ["4", 1]}},
        "7": {"class_type": "CLIPTextEncode", "inputs": {"text": negative, "clip": ["4", 1]}},
        "5": {"class_type": "EmptyLatentImage", "inputs": {"width": width, "height": height, "batch_size": 1}},
        "3": {"class_type": "KSampler", "inputs": {
            "seed": seed, "steps": STEPS, "cfg": CFG, "sampler_name": "euler",
            "scheduler": "sgm_uniform", "denoise": 1.0,
            "model": ["4", 0], "positive": ["6", 0], "negative": ["7", 0], "latent_image": ["5", 0]}},
        "8": {"class_type": "VAEDecode", "inputs": {"samples": ["3", 0], "vae": ["4", 2]}},
        "9": {"class_type": "SaveImage", "inputs": {"filename_prefix": "maple", "images": ["8", 0]}},
    }


def generate(item, seed):
    body = json.dumps({"prompt": workflow(item["prompt"], item["negative"], seed,
                                                item.get("width", WIDTH), item.get("height", HEIGHT)),
                       "client_id": str(uuid.uuid4())}).encode("utf-8")
    pid = json.loads(http("/prompt", body))["prompt_id"]
    while True:
        time.sleep(2)
        hist = json.loads(http("/history/" + pid))
        if pid in hist:
            entry = hist[pid]
            if entry.get("status", {}).get("status_str") == "error":
                raise RuntimeError(json.dumps(entry["status"].get("messages", []))[:800])
            img = entry["outputs"]["9"]["images"][0]
            q = urllib.parse.urlencode({"filename": img["filename"], "subfolder": img["subfolder"], "type": img["type"]})
            return http("/view?" + q)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("prompts")
    ap.add_argument("--only", help="file name(s) to generate, comma-separated")
    ap.add_argument("--overwrite", action="store_true")
    ap.add_argument("--new-seed", action="store_true")
    ap.add_argument("--out", help="output folder next to this sd folder (default: images)")
    a = ap.parse_args()
    global IMAGES
    if a.out:
        IMAGES = os.path.normpath(os.path.join(HERE, "..", a.out))

    try:
        http("/system_stats")
    except Exception:
        print("ComfyUI is not running. Start it with 2_start_comfyui.bat, wait until it says")
        print("'To see the GUI go to: http://127.0.0.1:8188', then run this again.")
        sys.exit(1)

    from PIL import Image
    os.makedirs(IMAGES, exist_ok=True)
    items = json.load(open(os.path.join(HERE, a.prompts), encoding="utf-8"))
    if a.only:
        wanted = {x.strip() for x in a.only.split(",") if x.strip()}
        items = [i for i in items if i["file"] in wanted]
    todo = [i for i in items if a.overwrite or a.only or not os.path.exists(os.path.join(IMAGES, i["file"]))]
    print(f"{len(todo)} image(s) to generate -> {IMAGES}")
    for n, item in enumerate(todo, 1):
        seed = random.randint(1, 2**31 - 1) if a.new_seed else item["seed"]
        t = time.time()
        print(f"[{n}/{len(todo)}] {item['file']}  ({item.get('note', '')})  seed={seed}", flush=True)
        try:
            png = generate(item, seed)
        except Exception as e:
            print("   failed:", e)
            continue
        out = os.path.join(IMAGES, item["file"])
        os.makedirs(os.path.dirname(out), exist_ok=True)
        Image.open(io.BytesIO(png)).convert("RGB").save(out, "JPEG", quality=92)
        print(f"   saved in {time.time() - t:.0f}s")
    print("Done.")


if __name__ == "__main__":
    main()
