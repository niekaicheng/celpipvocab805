"""Repaint the parchment map and plates into antique hand-drawn artwork (img2img via ComfyUI).
Saves 4 versions to ../images/map/map_v1.jpg ... map_v4.jpg and uses v2 as map_painted.jpg.
Usage: python gen_map.py            (ComfyUI must be running)
"""
import io, json, os, shutil, time, urllib.parse, urllib.request, uuid
SERVER = "http://127.0.0.1:8188"
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, "..", "images", "art"))
STYLE = ("ink and sepia watercolor on aged stained parchment, intricate hand-drawn linework, fine cross-hatching, "
         "delicate washes of ochre, umber and faded teal, antique 19th century manuscript illustration, masterpiece, highly detailed, no text")
JOBS = [
    ("map", "an antique hand-drawn fantasy city map seen from above, illustrated forests of tiny trees, hills drawn with hachures, "
            "tiny detailed houses, a castle on a ridge, tall towers on a hill, a winding river with a bridge, a sea with ornamental waves, old cartography, "),
    ("castle", "an antique cross-section engraving of a medieval castle on a hill above an underground vaulted shrine chamber with a tomb and an inscribed stone, "
               "earth strata, old architectural plate, "),
    ("tide", "an antique natural philosophy diagram of the sea and a steep hill, great brass turbines and tall towers on the summit, small houses on the slope, "
             "glowing light rising from the sea, old scientific plate, "),
    ("wraith", "a naturalist field sketchbook page with a large detailed drawing of a giant gentle sky creature like a manta ray and a whale, "
               "long ribbon fins, a starry translucent body and a trailing tail of light, small sketch of a brass instrument, Victorian field notes, "),
    ("harbour", "an antique hand-drawn street plan of a small harbour town, grid of tiny houses with roofs, a town square, wooden piers, a ferry, "
                "a river with a bridge, old cartography, "),
]
NEG = "text, letters, words, watermark, logo, photo, 3d render, blurry, lowres, modern"
VARIANTS = [(0.45, 101), (0.55, 202), (0.65, 303)]

def http(path, data=None, headers=None):
    req = urllib.request.Request(SERVER + path, data=data, headers=headers or ({"Content-Type": "application/json"} if data else {}))
    with urllib.request.urlopen(req, timeout=600) as r:
        return r.read()

def upload(path):
    boundary = uuid.uuid4().hex
    with open(path, "rb") as f:
        img = f.read()
    body = (f"--{boundary}\r\nContent-Disposition: form-data; name=\"overwrite\"\r\n\r\ntrue\r\n"
            f"--{boundary}\r\nContent-Disposition: form-data; name=\"image\"; filename=\"" + os.path.basename(path) + "\"\r\n"
            f"Content-Type: image/png\r\n\r\n").encode() + img + f"\r\n--{boundary}--\r\n".encode()
    r = json.loads(http("/upload/image", body, {"Content-Type": f"multipart/form-data; boundary={boundary}"}))
    return r["name"]

def run(name, prompt, denoise, seed):
    wf = {
        "4": {"class_type": "CheckpointLoaderSimple", "inputs": {"ckpt_name": "sdxl_lightning_8step.safetensors"}},
        "6": {"class_type": "CLIPTextEncode", "inputs": {"text": prompt, "clip": ["4", 1]}},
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
    for key, subject in JOBS:
        name = upload(os.path.join(HERE, "art", f"base_{key}.png"))
        for i, (d, seed) in enumerate(VARIANTS, 1):
            t = time.time()
            png = run(name, subject + STYLE, d, seed)
            Image.open(io.BytesIO(png)).convert("RGB").save(os.path.join(OUT, f"{key}_v{i}.jpg"), "JPEG", quality=92)
            print(f"{key}_v{i}.jpg  (repaint {d})  {time.time()-t:.0f}s", flush=True)
        shutil.copyfile(os.path.join(OUT, f"{key}_v2.jpg"), os.path.join(OUT, f"{key}.jpg"))
    print("Done. The page uses the v2 versions; tell Claude if you prefer v1 or v3 for any of them.")

if __name__ == "__main__":
    main()
