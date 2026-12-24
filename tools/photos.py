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
# Event photos from his official YouTube posts and videos (AMR Photos/social/).
# Crops remove the corner logos and empty wall. name: (file, crop box)
EVENTS = {
    # with national leaders
    "modi":         ("modi", (0.02, 0.47, 0.975, 1.00)),
    "modi-nirmal":  ("modi-nirmal", (0.00, 0.25, 1.00, 0.97)),
    "amit-shah":    ("amit-shah", (0.00, 0.00, 1.00, 0.80)),
    "nitin-nabin":  ("nitin-nabin", (0.00, 0.345, 1.00, 0.655)),
    "gadkari":      ("gadkari", (0.03, 0.36, 0.97, 0.74)),
    "vaishnaw":     ("vaishnaw", (0.00, 0.20, 1.00, 0.78)),
    # with the people
    "p-farmers":    ("p-farmers", (0.00, 0.13, 1.00, 1.00)),
    "p-women":      ("p-women", (0.00, 0.34, 1.00, 1.00)),
    "tiranga":      ("tiranga", (0.00, 0.10, 1.00, 1.00)),
    "torch":        ("torch", (0.00, 0.00, 1.00, 0.97)),
    "women-shg":    ("women-shg", (0.00, 0.42, 1.00, 1.00)),
    "bathukamma":   ("bathukamma", (0.00, 0.44, 1.00, 1.00)),
    "children":     ("children", (0.00, 0.14, 1.00, 0.96)),
    "schoolgirls":  ("schoolgirls", (0.00, 0.27, 1.00, 0.86)),
    "students":     ("students", (0.00, 0.18, 1.00, 1.00)),
    "farmers-grain": ("farmers-grain", (0.00, 0.18, 1.00, 0.93)),
    "pension":      ("pension", (0.00, 0.18, 1.00, 0.94)),
    "zero-hour":    ("zero-hour", (0.00, 0.00, 1.00, 0.80)),
    "custody":      ("custody", (0.00, 0.155, 1.00, 0.88)),
    "deeksha":      ("deeksha", (0.00, 0.115, 1.00, 0.84)),
    "house-arrest": ("3jK-FyMoyeo_2", (0.00, 0.00, 1.00, 1.00)),
    "pad-march":    ("pad-march", (0.004, 0.00, 0.996, 0.99)),
    "pad-wave":     ("pad-wave", (0.00, 0.20, 1.00, 0.84)),
    "pad-petals":   ("pad-petals", (0.00, 0.10, 1.00, 0.65)),
    "pad-stage":    ("pad-stage", (0.00, 0.00, 1.00, 1.00)),
    "pad-women":    ("pad-women", (0.00, 0.09, 1.00, 0.64)),
    "pad-aerial":   ("pad-aerial", (0.00, 0.05, 1.00, 0.80)),
    "pad-flag":     ("pad-flag", (0.00, 0.28, 1.00, 1.00)),
    "podium":       ("5-2", (0.00, 0.00, 1.00, 1.00)),
    "executive":    ("5-1", (0.00, 0.08, 1.00, 1.00)),
    "market-yard":  ("8-1", (0.00, 0.17, 1.00, 0.95)),
    "farmers":      ("8-2", (0.00, 0.17, 1.00, 1.00)),
    "bjlp":         ("0-1", (0.00, 0.26, 1.00, 1.00)),
    "nadda":        ("1-0", (0.00, 0.30, 1.00, 0.86)),
    "kgbv":         ("2-2", (0.00, 0.145, 0.93, 1.00)),
    "disha":        ("3-2", (0.00, 0.12, 1.00, 1.00)),
    "musi":         ("Wnci0sk_y0c_1", (0.00, 0.00, 1.00, 1.00)),
    "padayatra":    ("cZLMrpXiyGc_3", (0.00, 0.00, 1.00, 1.00)),
    "namo-nari":    ("t4Xofl7lC6U_3", (0.00, 0.00, 1.00, 0.90)),
    "rythu-gosa":   ("ngudS4FJQpM_1", (0.00, 0.00, 1.00, 1.00)),
    "rythu-dharna": ("iVBdAclQMkQ_2", (0.00, 0.00, 1.00, 1.00)),
    "nirudyoga":    ("vdSxfE0Ases_2", (0.00, 0.00, 1.00, 1.00)),
    "press-meet":   ("8E2n7aSXWfk_0", (0.00, 0.00, 1.00, 1.00)),
    "jawaharnagar": ("hOOfwFpDHLg_1", (0.00, 0.00, 1.00, 1.00)),
    "assembly":     ("KWBdS2sPmoo_1", (0.00, 0.00, 1.00, 1.00)),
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

    # Portrait cut out of its studio backdrop, for the home page hero
    cut = Image.open(ROOT / "AMR Photos" / "cutout-kanduva.png")
    for w in (560, 920):
        resize(cut, w).save(OUT / f"cutout-{w}.webp", quality=84, method=6)

    (OUT / "events").mkdir(exist_ok=True)
    for name, (file, box) in EVENTS.items():
        src = next((SRC / "social").glob(f"{file}.*"))
        c = crop(Image.open(src).convert("RGB"), box)
        for w in ((640, 1280, 1920) if name == "pad-march" else (640, 1280)):
            resize(c, min(w, c.width)).save(OUT / "events" / f"{name}-{w}.webp", quality=78, method=6)
        print(f'"{name}": [{c.width}, {c.height}],')

    # Opening scene. The three pictures in AMR Photos/hero were prepared by hand from his padayatra reel and photo:
    # him-2x (cut out above the fist; about 20 frames of the reel merged for sharpness), stage-phone and stage-wide (the public around him)
    for name, quality in (("him-2x", 84), ("stage-phone", 78), ("stage-wide", 80)):
        src = SRC / "hero" / f"{name}.png"
        if src.exists():
            Image.open(src).save(OUT / f"{name.removesuffix('-2x')}.webp", quality=quality, alpha_quality=92, method=6)

    # Covers for the padayatra reels (content/padayatra.mjs), 4:5
    (OUT / "reels").mkdir(exist_ok=True)
    for f in (SRC / "social").glob("reel-*.jpg"):
        c = crop(Image.open(f).convert("RGB"), (0, 0.12, 1, 0.823))
        resize(c, 480).save(OUT / "reels" / f"{f.stem[5:]}.webp", quality=78, method=6)

    # share.jpg (the picture shown on WhatsApp, Facebook and X) is a screenshot of the home page poster, made by hand.

    for name, file in PRESS.items():
        im = cache.setdefault(file, load(file)).copy()
        im.thumbnail((2400, 2400), Image.LANCZOS)
        im.save(OUT / "press" / f"{name}.jpg", quality=88, optimize=True, progressive=True)
        im.thumbnail((560, 700), Image.LANCZOS)
        im.save(OUT / "press" / f"{name}-small.webp", quality=78, method=6)


if __name__ == "__main__":
    main()
