#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Reflects the real UI: dark lime (#0c1405) over a dotted grid, glass
cards, pill badge, big numbers and the ascending weekly "steps" hero.
Deterministic, offline, fictional demo data only.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
BG = (12, 20, 5)
DOT = (44, 68, 19)
CARD = (26, 40, 12)
EDGE = (77, 124, 15)
LIME = (163, 230, 53)
PALE = (190, 242, 100)
TEXT = (236, 252, 203)
MUTED = (157, 184, 119)
WEEKS = [235, 245, 275, 315, 365, 405, 455, 495, 525, 535]  # demo totals
AVAIL = 660


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def base(w, h):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img)
    for x in range(13, w, 26):
        for y in range(13, h, 26):
            d.ellipse([x - 2, y - 2, x + 2, y + 2], fill=DOT)
    return img, d


def card(d, box):
    d.rounded_rectangle(box, radius=20, fill=CARD, outline=EDGE, width=1)


def hm(m):
    return f"{m // 60}h{m % 60:02d}"


def draw_steps(d, x0, y_base, w, max_h, upto):
    n = len(WEEKS)
    slot = w / n
    for i, total in enumerate(WEEKS):
        h = max(24, int(max_h * total / AVAIL))
        x = x0 + i * slot + slot * 0.16
        bw = slot * 0.68
        shown = i < upto
        color = PALE if (i + 1) % 2 == 0 else (132, 204, 22)
        if not shown:
            color = (38, 56, 18)
        d.rounded_rectangle([x, y_base - h, x + bw, y_base], radius=10, fill=color)
        if shown:
            d.text((x + bw / 2, y_base - h - 24), hm(total), font=font(17, True),
                   fill=TEXT, anchor="mm")
        d.text((x + bw / 2, y_base + 18), f"W{i + 1}", font=font(16, True),
               fill=(217, 249, 157) if shown else MUTED, anchor="mm")


def print_png():
    w, h = 1280, 800
    img, d = base(w, h)
    d.rounded_rectangle([48, 40, 330, 76], radius=18, outline=EDGE, fill=(20, 32, 8))
    d.text((189, 58), "Gradual plan · local only", font=font(17, True), fill=PALE, anchor="mm")
    d.text((48, 96), "ARA 1169", font=font(52, True), fill=LIME)
    d.text((330, 96), "· Caregiver Plans", font=font(52, True), fill=TEXT)
    d.text((48, 162), "A gentle staircase for care routines: small weekly steps.",
           font=font(22), fill=MUTED)
    for x, y, lab in [(1120, 52, "EN"), (1180, 52, "PT"), (1240, 52, "ES")]:
        on = lab == "EN"
        d.rounded_rectangle([x - 26, y - 18, x + 26, y + 18], radius=18,
                            fill=LIME if on else (20, 32, 8), outline=EDGE)
        d.text((x, y), lab, font=font(17, True), fill=(22, 36, 10) if on else PALE, anchor="mm")
    cards = [("NOW", "3h55", "/week"), ("PLANNED", "8h55", "/week"),
             ("AVAILABILITY", "11h00", "/week"), ("WEEKS", "10", ""),
             ("REST DAYS", "2", ""), ("FINAL LOAD", "Moderate", "")]
    cw = (w - 96 - 5 * 16) / 6
    for i, (lab, big, small) in enumerate(cards):
        x = 48 + i * (cw + 16)
        card(d, [x, 216, x + cw, 332])
        d.text((x + 16, 234), lab, font=font(14, True), fill=MUTED)
        d.text((x + 16, 262), big, font=font(34 if len(big) < 8 else 23, True), fill=TEXT)
        if small:
            d.text((x + 16, 304), small, font=font(15), fill=MUTED)
    d.text((48, 366), "The staircase, week by week", font=font(26, True), fill=TEXT)
    card(d, [48, 408, w - 48, 712])
    draw_steps(d, 76, 652, w - 152, 190, len(WEEKS))
    d.text((48, 736), "Organisational aid only — does not replace a health professional.",
           font=font(18), fill=(254, 243, 199))
    img.save(ASSETS / "print.png")


def demo_gif():
    w, h = 960, 540
    frames = []
    for upto in range(1, len(WEEKS) + 2):
        img, d = base(w, h)
        d.text((40, 34), "ARA 1169 · Caregiver Plans", font=font(34, True), fill=TEXT)
        d.text((40, 82), "Gradual weekly care load — fictional demo", font=font(20), fill=MUTED)
        card(d, [40, 130, w - 40, 452])
        draw_steps(d, 64, 396, w - 128, 190, min(upto, len(WEEKS)))
        shown = WEEKS[min(upto, len(WEEKS)) - 1]
        d.text((40, 478), f"Week {min(upto, len(WEEKS))}: {hm(shown)}/week of {hm(AVAIL)} available",
               font=font(22, True), fill=PALE)
        frames.append(img)
    frames += [frames[-1]] * 3
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=420, loop=0)


if __name__ == "__main__":
    ASSETS.mkdir(exist_ok=True)
    print_png()
    demo_gif()
    print("wrote assets/print.png and assets/demo.gif")
