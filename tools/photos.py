"""Crop and compress the original portraits into src/assets/img.

Run from the project folder:  python tools/photos.py
Crop boxes are fractions of the original: (left, top, right, bottom).
Camera metadata is not copied into the output files.
"""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "AMR Photos"
OUT = ROOT / "src" / "assets" / "img"

# name: (file, crop box, output widths)
CROPS = {
    "leader":       ("DSC03508", (0.00, 0.040, 1.00, 0.860), (640, 960, 1400)),
    "leader-phone": ("DSC03508", (0.00, 0.045, 1.00, 0.600), (480, 750, 1080)),
    "hero":         ("DSC03471", (0.00, 0.045, 1.00, 0.845), (640, 960, 1400)),
    "hero-phone":   ("DSC03471", (0.02, 0.065, 0.98, 0.665), (480, 750, 1080)),
    "about":        ("DSC03508", (0.06, 0.035, 0.94, 0.935), (480, 800, 1200)),
    "appointments": ("DSC03822", (0.00, 0.085, 1.00, 0.690), (480, 800, 1200)),
    "office":       ("DSC03848", (0.00, 0.105, 1.00, 0.585), (640, 1000, 1500)),
    "trust":        ("DSC03456", (0.05, 0.065, 0.95, 0.790), (480, 800, 1200)),
}
PRESS = {
    "portrait-namaste": "DSC03471",
    "portrait-kanduva": "DSC03508",
    "portrait-standing": "DSC03456",
    "portrait-seated": "DSC03822",
    "portrait-seated-kanduva": "DSC03848",
}


def load(name):
    im = ImageOps.exif_transpose(Image.open(SRC / f"{name}.jpg")).convert("RGB")
    return im


def crop(im, box):
    w, h = im.size
    return im.crop((round(box[0] * w), round(box[1] * h), round(box[2] * w), round(box[3] * h)))


def resize(im, width):
    return im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "press").mkdir(exist_ok=True)
    cache = {}
    for name, (file, box, widths) in CROPS.items():
        im = cache.setdefault(file, load(file))
        c = crop(im, box)
        for w in widths:
            r = resize(c, w)
            r.save(OUT / f"{name}-{w}.webp", quality=80, method=6)
            if w == widths[1]:
                r.save(OUT / f"{name}-{w}.jpg", quality=82, optimize=True, progressive=True)
        print(name, [f"{(OUT / f'{name}-{w}.webp').stat().st_size // 1024} KB" for w in widths], r.size)

    # Sharing image for WhatsApp, Facebook and X (1200 x 630)
    im = cache["DSC03508"]
    h = im.width * 630 / 1200
    top = im.height * 0.055
    share = im.crop((0, round(top), im.width, round(top + h))).resize((1200, 630), Image.LANCZOS)
    share.save(OUT / "share.jpg", quality=84, optimize=True, progressive=True)

    for name, file in PRESS.items():
        im = cache.setdefault(file, load(file)).copy()
        im.thumbnail((2400, 2400), Image.LANCZOS)
        im.save(OUT / "press" / f"{name}.jpg", quality=88, optimize=True, progressive=True)
        im.thumbnail((560, 700), Image.LANCZOS)
        im.save(OUT / "press" / f"{name}-small.webp", quality=78, method=6)


if __name__ == "__main__":
    main()
