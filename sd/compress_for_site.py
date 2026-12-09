"""Make image2/ small enough for GitHub Pages, keeping full-size originals in image2_full/.

  python compress_for_site.py          # compress every new or redrawn picture
  python compress_for_site.py --dry    # only report what would change

What it does for each site picture (story, word, set, portrait, art):
  1. copies the full-size file to image2_full/<same path> (overwrites an older original)
  2. rewrites image2/<path> as a smaller progressive JPEG
  3. records size + time in image2/.compressed.json, so a picture is compressed only once;
     a picture that is drawn again later (new size/time) is picked up on the next run.
Set variants (image2/places/<set>_a|b.jpg) are left at full size: the generators read them.
"""
import argparse, json, os, shutil, sys, time

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
IMG = os.path.join(ROOT, "image2")
FULL = os.path.join(ROOT, "image2_full")
MANIFEST = os.path.join(IMG, ".compressed.json")
# folder (relative to image2) -> (max width, JPEG quality)
RULES = [("", 1280, 80), ("vocab", 800, 80), ("places/final", 1280, 80), ("chars", 960, 82), ("art", 1280, 82)]


def targets():
    for sub, width, q in RULES:
        d = os.path.join(IMG, sub)
        if not os.path.isdir(d):
            continue
        for name in sorted(os.listdir(d)):
            if name.lower().endswith(".jpg"):
                rel = os.path.join(sub, name).replace("\\", "/")
                yield rel, width, q


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry", action="store_true")
    ap.add_argument("--limit", type=int, default=0, help="stop after this many (for running in parts)")
    a = ap.parse_args()
    from PIL import Image
    done = json.load(open(MANIFEST, encoding="utf-8")) if os.path.exists(MANIFEST) else {}
    before = after = n = 0
    now = time.time()
    for rel, width, q in targets():
        p = os.path.join(IMG, rel)
        st = os.stat(p)
        if done.get(rel) == [st.st_size, int(st.st_mtime)]:
            continue                                   # already compressed and not redrawn since
        if now - st.st_mtime < 60:
            continue                                   # may still be being written by a generator
        if a.dry:
            n += 1; before += st.st_size; continue
        full = os.path.join(FULL, rel)
        os.makedirs(os.path.dirname(full), exist_ok=True)
        shutil.copy2(p, full)
        im = Image.open(full).convert("RGB")
        if im.width > width:
            im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        im.save(p, "JPEG", quality=q, optimize=True, progressive=True)   # the original is safe in image2_full/
        st2 = os.stat(p)
        done[rel] = [st2.st_size, int(st2.st_mtime)]
        before += st.st_size; after += st2.st_size; n += 1
        if n % 50 == 0:
            json.dump(done, open(MANIFEST, "w", encoding="utf-8"))
            print(f"  {n} done ...", flush=True)
        if a.limit and n >= a.limit:
            break
    if not a.dry:
        json.dump(done, open(MANIFEST, "w", encoding="utf-8"))
    mb = lambda b: f"{b / 1048576:.0f} MB"
    if a.dry:
        print(f"{n} picture(s) to compress, {mb(before)} now")
    else:
        print(f"{n} picture(s) compressed: {mb(before)} -> {mb(after)}; originals in image2_full/")


if __name__ == "__main__":
    main()
