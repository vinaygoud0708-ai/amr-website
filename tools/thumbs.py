"""Make sharp local thumbnails for the hand-picked videos in content/videos.mjs.

Run after adding videos:  python tools/thumbs.py
Landscape videos become 16:9. Shorts are cropped to 4:5, which removes the black bars many of them carry.
Videos without a local thumbnail (new daily uploads) use YouTube's own.
"""
import concurrent.futures as cf
import io
import re
import urllib.request
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src" / "assets" / "img" / "v"
# Better frame than YouTube's chosen thumbnail (1, 2 or 3), where that one is a poster or shows someone else.
FRAME = {"6elBceQ2EP8": 2, "tU2eDmdwUrM": 3, "CCw_unf-xog": 2, "7g7p9ZDw81U": 2, "L2mNouJAwGA": 3, "Wnci0sk_y0c": 1,
         "cZLMrpXiyGc": 3, "vdSxfE0Ases": 2, "vu5cxptDIX0": 1, "c6uAAr_MyNM": 1, "pCd4lVFPzwg": 1, "P5geGB1pel4": 1,
         "_7vz5SsEg-A": 3, "aVkpckmWY_k": 2}
# Shorts with a coloured frame around the picture: crop in by this much.
ZOOM = {"pCd4lVFPzwg": 1.2, "iXhI01sNBLk": 1.2, "cZnPLeV_lCc": 1.2, "zsKxsECtvtE": 1.15, "sb-qWXLVhIc": 1.15}
ENTRY = re.compile(r"v\('([\w-]{11})', '[\d-]+', \d+, (true|false)")


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    return Image.open(io.BytesIO(urllib.request.urlopen(req, timeout=25).read())).convert("RGB")


def first(vid, names):
    for name in names:
        try:
            return fetch(f"https://i.ytimg.com/vi/{vid}/{name}.jpg")
        except Exception:
            continue
    raise RuntimeError(f"no thumbnail for {vid}")


def cover(im, ratio):
    """Centre crop to width / height = ratio."""
    w, h = im.size
    if w / h > ratio:
        nw = round(h * ratio)
        return im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    nh = round(w / ratio)
    return im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))


def trim_bars(im):
    """Remove black bars above and below the picture."""
    small = im.convert("L").resize((32, 200))
    rows = [sum(small.crop((0, y, 32, y + 1)).getdata()) / 32 for y in range(200)]
    top = next((y for y in range(60) if rows[y] > 16), 0)
    bottom = next((y for y in range(60) if rows[199 - y] > 16), 0)
    return im.crop((0, im.height * top // 200, im.width, im.height * (200 - bottom) // 200))


def zoom(im, by):
    w, h = im.size
    dx, dy = round(w * (1 - 1 / by) / 2), round(h * (1 - 1 / by) / 2)
    return im.crop((dx, dy, w - dx, h - dy))


def make(item):
    vid, short = item
    out = OUT / f"{vid}.webp"
    if short:
        names = [f"oar{FRAME[vid]}"] if vid in FRAME else []
        im = trim_bars(zoom(first(vid, names + ["oar2", "oar1", "hqdefault"]), ZOOM.get(vid, 1)))
        im = cover(im, 4 / 5).resize((480, 600), Image.LANCZOS)
    else:
        names = [f"maxres{FRAME[vid]}"] if vid in FRAME else []
        im = cover(first(vid, names + ["maxresdefault", "sddefault", "hqdefault"]), 16 / 9).resize((800, 450), Image.LANCZOS)
    im.save(out, quality=76, method=6)
    return f"{vid} {out.stat().st_size // 1024} KB"


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    text = (ROOT / "content" / "videos.mjs").read_text(encoding="utf-8")
    items = [(m[1], m[2] == "true") for m in ENTRY.finditer(text)]
    with cf.ThreadPoolExecutor(10) as ex:
        for line in ex.map(make, items):
            print(line)
    print(len(items), "videos,", sum(f.stat().st_size for f in OUT.glob("*.webp")) // 1024, "KB in total")


if __name__ == "__main__":
    main()
