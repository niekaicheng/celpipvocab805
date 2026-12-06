"""Repaint the map layout into a hand-painted RTS-style terrain map (img2img via ComfyUI).
Saves 4 versions to ../images/map/map_v1.jpg ... map_v4.jpg and uses v2 as map_painted.jpg.
Usage: python gen_map.py            (ComfyUI must be running)
"""
import io, json, os, shutil, time, urllib.parse, urllib.request, uuid
SERVER = "http://127.0.0.1:8188"
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, "..", "images", "map"))
LAYOUT = os.path.join(HERE, "map", "map_layout.png")
PROMPT = ("top-down view of a fantasy real-time strategy game world map, hand-painted terrain textures, "
          "lush green grass, winding dirt roads, cobblestone town with red roofs, rocky brown cliffs, "
          "dense forests of round trees, a river and a sea coast with white foam, "
          "glowing crystal towers on a hill, a stone castle on a ridge, wooden piers, "
          "classic 2000s RTS game art, painterly, vibrant colours, highly detailed, orthographic aerial view, no text")
NEG = "text, letters, words, watermark, logo, perspective, horizon, sky, blurry, lowres"
VARIANTS = [(0.45, 11), (0.55, 22), (0.62, 33), (0.70, 44)]

def http(path, data=None, headers=None):
    req = urllib.request.Request(SERVER + path, data=data, headers=headers or ({"Content-Type": "application/json"} if data else {}))
    with urllib.request.urlopen(req, timeout=600) as r:
        return r.read()

def upload(path):
    boundary = uuid.uuid4().hex
    with open(path, "rb") as f:
        img = f.read()
    body = (f"--{boundary}\r\nContent-Disposition: form-data; name=\"overwrite\"\r\n\r\ntrue\r\n"
            f"--{boundary}\r\nContent-Disposition: form-data; name=\"image\"; filename=\"maple_map_layout.png\"\r\n"
            f"Content-Type: image/png\r\n\r\n").encode() + img + f"\r\n--{boundary}--\r\n".encode()
    r = json.loads(http("/upload/image", body, {"Content-Type": f"multipart/form-data; boundary={boundary}"}))
    return r["name"]

def run(name, denoise, seed):
    wf = {
        "4": {"class_type": "CheckpointLoaderSimple", "inputs": {"ckpt_name": "sdxl_lightning_8step.safetensors"}},
        "6": {"class_type": "CLIPTextEncode", "inputs": {"text": PROMPT, "clip": ["4", 1]}},
        "7": {"class_type": "CLIPTextEncode", "inputs": {"text": NEG, "clip": ["4", 1]}},
        "10": {"class_type": "LoadImage", "inputs": {"image": name}},
        "11": {"class_type": "VAEEncode", "inputs": {"pixels": ["10", 0], "vae": ["4", 2]}},
        "3": {"class_type": "KSampler", "inputs": {"seed": seed, "steps": 8, "cfg": 1.0, "sampler_name": "euler",
              "scheduler": "sgm_uniform", "denoise": denoise, "model": ["4", 0], "positive": ["6", 0],
              "negative": ["7", 0], "latent_image": ["11", 0]}},
        "8": {"class_type": "VAEDecode", "inputs": {"samples": ["3", 0], "vae": ["4", 2]}},
        "9": {"class_type": "SaveImage", "inputs": {"filename_prefix": "maple_map", "images": ["8", 0]}},
    }
    pid = json.loads(http("/prompt", json.dumps({"prompt": wf, "client_id": str(uuid.uuid4())}).encode()))["prompt_id"]
    while True:
        time.sleep(2)
        h = json.loads(http("/history/" + pid))
        if pid in h:
            img = h[pid]["outputs"]["9"]["images"][0]
            q = urllib.parse.urlencode({"filename": img["filename"], "subfolder": img["subfolder"], "type": img["type"]})
            return http("/view?" + q)

def main():
    try:
        http("/system_stats")
    except Exception:
        print("ComfyUI is not running. Start 2_start_comfyui.bat first."); return
    from PIL import Image
    os.makedirs(OUT, exist_ok=True)
    name = upload(LAYOUT)
    for i, (d, seed) in enumerate(VARIANTS, 1):
        t = time.time()
        png = run(name, d, seed)
        out = os.path.join(OUT, f"map_v{i}.jpg")
        Image.open(io.BytesIO(png)).convert("RGB").save(out, "JPEG", quality=92)
        print(f"map_v{i}.jpg  (repaint strength {d})  {time.time()-t:.0f}s", flush=True)
    shutil.copyfile(os.path.join(OUT, "map_v2.jpg"), os.path.join(OUT, "map_painted.jpg"))
    print("Done. map_painted.jpg = map_v2.jpg (tell Claude which version you like best)")

if __name__ == "__main__":
    main()
