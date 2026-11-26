"""Build Yakkety's celebration GIFs (gifs/*.gif) from the mascot PNGs in png/.

    pip install pillow
    python3 scripts/build-gifs.py path/to/Montserrat-ExtraBold.ttf

The mascot is only moved and scaled uniformly: never rotated, recoloured,
cropped or given props (see "Usage rules" in README.md). Backgrounds are
paper, white or the cream tile, the only grounds the mascot may sit on.
"""
import math, random, os, sys
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "gifs"); os.makedirs(OUT, exist_ok=True)
if len(sys.argv) < 2: sys.exit("usage: python3 scripts/build-gifs.py path/to/Montserrat-ExtraBold.ttf")
FONT = sys.argv[1]
S = 360; K = 2; W = S * K; N = 32; DUR = 70
PAPER = (247, 245, 240); CREAM = (255, 233, 210); WHITE = (255, 255, 255)
BLUE = (52, 96, 148); ORANGE = (213, 126, 0); ODEEP = (160, 95, 0); MID = (28, 38, 51)
GOLD = (244, 195, 0); LBLUE = (153, 202, 234); PINK = (232, 110, 140); GREEN = (75, 139, 42); TOFFEE_D = (184, 97, 30)
CONF = [ORANGE, GOLD, LBLUE, PINK, BLUE, GREEN]

def load(n):
    im = Image.open(os.path.join(ROOT, "png", "yakkety-" + n + ".png")).convert("RGBA"); return im.crop(im.getbbox())
YAK = {"idle": load("idle"), "done": load("done")}

def font(px): return ImageFont.truetype(FONT, int(px * K))
def text(d, xy, s, px, fill, sc=1.0):
    if sc <= 0.02: return
    d.text((xy[0] * K, xy[1] * K), s, font=font(max(6, px * sc)), fill=fill, anchor="mm")
def ease(t): return 1 - (1 - t) ** 3
def pop(t, a, b):
    if t <= a: return 0.0
    if t >= b: return 1.0
    x = (t - a) / (b - a); return ease(x) + 0.22 * math.sin(x * math.pi) * (1 - x)

def yak(im, face, cx, cy, h):
    src = YAK[face]; s = h * K / src.height
    y = src.resize((max(1, int(src.width * s)), max(1, int(src.height * s))), Image.LANCZOS)
    im.alpha_composite(y, (int(cx * K - y.width / 2), int(cy * K - y.height / 2)))

def star(d, cx, cy, r, fill, rot=0):
    pts = [((cx + (r if i % 2 == 0 else r * .45) * math.cos(rot + i * math.pi / 5 - math.pi / 2)) * K,
            (cy + (r if i % 2 == 0 else r * .45) * math.sin(rot + i * math.pi / 5 - math.pi / 2)) * K) for i in range(10)]
    d.polygon(pts, fill=fill)
def heart(d, cx, cy, r, fill):
    cx *= K; cy *= K; r *= K
    d.ellipse([cx - r, cy - r * .9, cx, cy + r * .1], fill=fill); d.ellipse([cx, cy - r * .9, cx + r, cy + r * .1], fill=fill)
    d.polygon([(cx - r * .98, cy - r * .25), (cx + r * .98, cy - r * .25), (cx, cy + r)], fill=fill)

def canvas(bg):
    im = Image.new("RGBA", (W, W), bg + (255,)); return im, ImageDraw.Draw(im)
def save(name, frames):
    fr = [f.convert("RGB").resize((S, S), Image.LANCZOS) for f in frames]
    pal = fr[len(fr) // 2].quantize(colors=96, method=Image.Quantize.MEDIANCUT)
    q = [f.quantize(palette=pal, dither=Image.Dither.NONE) for f in fr]
    p = os.path.join(OUT, name + ".gif")
    q[0].save(p, save_all=True, append_images=q[1:], duration=DUR, loop=0, optimize=True)
    print(name, os.path.getsize(p) // 1024, "KB")

random.seed(11)

def yay_you():
    parts = [(random.uniform(0, S), random.uniform(-S, 0), random.uniform(2, 5), random.choice(CONF), random.uniform(0, 6)) for _ in range(60)]
    out = []
    for i in range(N):
        t = i / N; im, d = canvas(PAPER)
        for x, y, v, c, ph in parts:
            yy = (y + v * i * 6) % (S + 40) - 20; xx = x + 8 * math.sin(ph + i * .4); w = 7 * abs(math.cos(ph + i * .5)) + 2
            d.rectangle([(xx - w / 2) * K, (yy - 4) * K, (xx + w / 2) * K, (yy + 4) * K], fill=c)
        hop = abs(math.sin(t * 4 * math.pi)) * 30
        yak(im, "done", S / 2, 150 - hop, 200)
        text(d, (S / 2, 305), "YAY YOU!", 54, BLUE, pop(t, .05, .3))
        out.append(im)
    save("yakkety-yay-you", out)

def thanks_a_yak():
    hs = [(random.uniform(20, 340), random.uniform(0, S + 60), random.uniform(9, 18), random.choice([PINK, ORANGE, (245, 60, 100)]), random.uniform(0, 6)) for _ in range(16)]
    out = []
    for i in range(N):
        t = i / N; im, d = canvas(CREAM)
        for x, y, r, c, ph in hs:
            heart(d, x + 8 * math.sin(ph + i * .3), (y - i * (S + 60) / N) % (S + 60) - 30, r, c)
        sway = 14 * math.sin(t * 2 * math.pi)
        face = "done" if (i % 16) in (6, 7, 8, 9) else "idle"
        yak(im, face, S / 2 + sway, 150, 200)
        text(d, (S / 2, 300), "THANKS A YAK!", 40, ODEEP)
        out.append(im)
    save("yakkety-thanks-a-yak", out)

def yaktastic():
    out = []
    for i in range(N):
        t = i / N; im, d = canvas(WHITE)
        for j in range(6):
            a = t * 2 * math.pi + j * math.pi / 3
            star(d, S / 2 + 135 * math.cos(a), 150 + 110 * math.sin(a), 16 + 4 * math.sin(i * .5 + j), [GOLD, ORANGE, LBLUE][j % 3], rot=a)
        sc = 1 + .05 * math.sin(t * 4 * math.pi)
        yak(im, "done", S / 2, 150, 190 * sc)
        text(d, (S / 2, 310), "YAK-TASTIC!", 50, ORANGE, pop(t, .05, .3))
        out.append(im)
    save("yakkety-yaktastic", out)

def you_rock():
    out = []
    for i in range(N):
        t = i / N; im, d = canvas(PAPER)
        for j in range(12):
            a = j * math.pi / 6 + t * math.pi / 3
            r1, r2 = 115, 140 + 8 * math.sin(i * .6 + j)
            d.line([(S / 2 + r1 * math.cos(a)) * K, (150 + r1 * math.sin(a)) * K, (S / 2 + r2 * math.cos(a)) * K, (150 + r2 * math.sin(a)) * K], fill=LBLUE, width=6 * K)
        hop = 16 if (i // 4) % 2 else 0
        yak(im, "done", S / 2, 150 - hop, 195)
        text(d, (S / 2, 310), "YOU ROCK!", 52, BLUE, pop(t, .0, .25))
        out.append(im)
    save("yakkety-you-rock", out)

def superstar():
    out = []
    for i in range(N):
        t = i / N; im, d = canvas(CREAM)
        rise = pop(t, 0, .4)
        face = "done" if t > .45 else "idle"
        yak(im, face, S / 2, 360 - 210 * rise, 200)
        d.rectangle([0, 255 * K, W, W], fill=CREAM + (255,))
        if t > .4:
            for j in range(5):
                a = j * 2 * math.pi / 5 + t * 3
                star(d, S / 2 + 120 * math.cos(a), 140 + 90 * math.sin(a), 12, GOLD, rot=a)
        text(d, (S / 2, 300), "HEY, SUPERSTAR", 36, ODEEP, pop(t, .4, .6))
        out.append(im)
    save("yakkety-hey-superstar", out)

def yakkety_yay():
    bursts = [(70, 70, 0, ORANGE), (290, 80, 9, BLUE), (60, 230, 17, PINK), (300, 230, 24, GREEN)]
    out = []
    for i in range(N):
        t = i / N; im, d = canvas(WHITE)
        for bx, by, st, c in bursts:
            k = ((i - st) % N) / 14
            if 0 < k <= 1:
                r = 50 * ease(k)
                for j in range(12):
                    a = j * math.pi / 6
                    d.ellipse([(bx + r * math.cos(a) - 4) * K, (by + r * math.sin(a) - 4) * K, (bx + r * math.cos(a) + 4) * K, (by + r * math.sin(a) + 4) * K], fill=c)
        sc = pop(t, 0, .3)
        if sc > .02: yak(im, "done", S / 2, 150, 200 * sc)
        text(d, (S / 2, 305), "YAKKETY YAY!", 44, ORANGE, pop(t, .2, .45))
        out.append(im)
    save("yakkety-yay", out)

def so_proud():
    out = []
    for i in range(N):
        t = i / N; im, d = canvas(PAPER)
        beat = 1 + .12 * max(0, math.sin(t * 4 * math.pi))
        heart(d, 70, 90, 26 * beat, (245, 60, 100)); heart(d, 292, 90, 26 * beat, (245, 60, 100))
        heart(d, 60, 220, 16 * beat, PINK); heart(d, 302, 220, 16 * beat, PINK)
        yak(im, "done", S / 2, 150 - 6 * math.sin(t * 2 * math.pi), 200)
        text(d, (S / 2, 302), "SO PROUD OF YOU", 34, BLUE)
        out.append(im)
    save("yakkety-so-proud", out)

def yak_you():
    out = []
    for i in range(N):
        t = i / N; im, d = canvas(CREAM)
        bow = 14 * max(0, math.sin(t * 2 * math.pi))
        face = "done" if bow > 5 else "idle"
        yak(im, face, S / 2, 150 + bow * .6, 200)
        text(d, (S / 2, 292), "YAK YOU", 46, ODEEP)
        text(d, (S / 2, 332), "VERY MUCH", 30, MID)
        out.append(im)
    save("yakkety-yak-you-very-much", out)

def team_yac():
    out = []
    for i in range(N):
        t = i / N; im, d = canvas(WHITE)
        for j, x in enumerate([75, 180, 285]):
            hop = max(0, math.sin(t * 2 * math.pi - j * 1.0)) * 34
            yak(im, "done" if hop > 10 else "idle", x, 170 - hop, 120)
        text(d, (S / 2, 300), "TEAM YAC!", 54, BLUE, pop(t, .0, .25))
        out.append(im)
    save("yakkety-team-yac", out)

def best_yak():
    out = []
    for i in range(N):
        t = i / N; im, d = canvas(PAPER)
        d.ellipse([90 * K, 225 * K, 270 * K, 250 * K], fill=(226, 230, 236, 255))
        yak(im, "done", S / 2, 140, 190)
        for j, (w, a, b) in enumerate([("BEST.", .0, .2), ("YAK.", .2, .4), ("EVER.", .4, .6)]):
            text(d, (75 + j * 105, 300), w, 38, [BLUE, ORANGE, BLUE][j], pop(t, a, b))
        out.append(im)
    save("yakkety-best-yak-ever", out)

for fn in [yay_you, thanks_a_yak, yaktastic, you_rock, superstar, yakkety_yay, so_proud, yak_you, team_yac, best_yak]:
    fn()
