# Makes public/og.jpg, the image shown when the site's link is shared.
# Run from the project folder:  python3 scripts/make-og-image.py
# Needs Pillow (pip install pillow) and these Google Fonts (free) saved in
# FONT_DIR: Fraunces[SOFT,WONK,opsz,wght].ttf, DMSans[opsz,wght].ttf,
# DMMono-Regular.ttf, DMMono-Medium.ttf.
import os
import random
from PIL import Image, ImageDraw, ImageFilter, ImageFont

FONT_DIR = os.environ.get("FONT_DIR", "fonts")
W, H = 1200, 630
S = 2  # draw at 2x, downscale at the end for smooth edges

# Catppuccin Mocha (same palette as the site's dark mode)
BASE = (30, 30, 46)        # #1e1e2e
TEXT = (205, 214, 244)     # #cdd6f4
SUBTEXT = (166, 173, 200)  # #a6adc8
OVERLAY = (127, 132, 156)  # #7f849c
SURFACE = (49, 50, 68)     # #313244
TEAL = (148, 226, 213)     # #94e2d5
BLUE = (137, 180, 250)     # #89b4fa
GREEN = (166, 227, 161)    # #a6e3a1


def variable_font(name, size, **axes):
    f = ImageFont.truetype(os.path.join(FONT_DIR, name), size)
    info = f.get_variation_axes()
    names = [(a["name"].decode() if isinstance(a["name"], bytes) else a["name"]).lower() for a in info]
    current = [a["default"] for a in info]
    for key, value in axes.items():
        current[names.index(key.lower())] = value
    f.set_variation_by_axes(current)
    return f


def fraunces(size, weight):
    return variable_font("Fraunces[SOFT,WONK,opsz,wght].ttf", size, Weight=weight, **{"Optical size": 144})


def dm_sans(size, weight):
    return variable_font("DMSans[opsz,wght].ttf", size, Weight=weight)


def dm_mono(size, medium=False):
    return ImageFont.truetype(os.path.join(FONT_DIR, "DMMono-Medium.ttf" if medium else "DMMono-Regular.ttf"), size)


img = Image.new("RGB", (W * S, H * S), BASE)
d = ImageDraw.Draw(img)

# Faint dot grid across the top that fades out (echoes the site's header).
random.seed(7)
for y in range(0, 230 * S, 8 * S):
    fade = 1 - y / (230 * S)
    for x in range(0, W * S, 8 * S):
        a = random.uniform(0.08, 0.35) * fade
        c = tuple(int(BASE[i] + (TEXT[i] - BASE[i]) * a) for i in range(3))
        d.rectangle([x, y, x + 2 * S, y + 2 * S], fill=c)

LEFT = 80 * S
MAX_TEXT_W = 640 * S


def text_w(t, f):
    l, _, r, _ = d.textbbox((0, 0), t, font=f)
    return r - l


# Small label, like the site's section labels
label_f = dm_mono(20 * S, medium=True)
label = "PORTFOLIO"
x = LEFT
for ch in label:  # letter-spaced
    d.text((x, 118 * S), ch, font=label_f, fill=TEAL)
    x += text_w(ch, label_f) + int(3.2 * S)

# Name
name_f = fraunces(90 * S, 600)
assert text_w("Cherish Billa", name_f) <= MAX_TEXT_W
d.text((LEFT, 150 * S), "Cherish Billa", font=name_f, fill=TEXT)

# Subtitle
sub_f = dm_sans(31 * S, 400)
sub = "Data Science & AI undergrad at IIT Guwahati"
assert text_w(sub, sub_f) <= MAX_TEXT_W, text_w(sub, sub_f) / S
d.text((LEFT, 280 * S), sub, font=sub_f, fill=SUBTEXT)

# Interests in a teal-to-blue gradient
int_f = dm_sans(26 * S, 600)
interests = "Computer Vision  ·  Multimodal Learning  ·  VLMs"
assert text_w(interests, int_f) <= MAX_TEXT_W, text_w(interests, int_f) / S
mask = Image.new("L", img.size, 0)
ImageDraw.Draw(mask).text((LEFT, 338 * S), interests, font=int_f, fill=255)
grad = Image.new("RGB", img.size)
gd = ImageDraw.Draw(grad)
x0, x1 = LEFT, LEFT + text_w(interests, int_f)
for x in range(img.size[0]):
    t = min(1, max(0, (x - x0) / max(1, x1 - x0)))
    gd.line([(x, 0), (x, img.size[1])], fill=tuple(int(TEAL[i] + (BLUE[i] - TEAL[i]) * t) for i in range(3)))
img.paste(grad, (0, 0), mask)

# Badge: "● Incoming AI @ HP"
badge_f = dm_sans(27 * S, 500)
badge = "Incoming AI @ HP"
pad_x, dot = 26 * S, 14 * S
bw = pad_x + dot + 14 * S + text_w(badge, badge_f) + pad_x
bh = 58 * S
bx, by = LEFT, 412 * S
border = tuple(int(BASE[i] + (TEXT[i] - BASE[i]) * 0.22) for i in range(3))
d.rounded_rectangle([bx, by, bx + bw, by + bh], radius=bh // 2, fill=SURFACE, outline=border, width=2 * S)
cy = by + bh // 2
d.ellipse([bx + pad_x, cy - dot // 2, bx + pad_x + dot, cy + dot // 2], fill=GREEN)
_, t, _, b = d.textbbox((0, 0), badge, font=badge_f)
d.text((bx + pad_x + dot + 14 * S, cy - (t + b) // 2), badge, font=badge_f, fill=TEXT)

# Site address
d.text((LEFT, 545 * S), "persive07.github.io", font=dm_mono(23 * S), fill=OVERLAY)

# Photo in a circle with a soft teal glow, on the right
R = 175 * S
cx, cyc = 955 * S, 330 * S
glow = Image.new("L", img.size, 0)
ImageDraw.Draw(glow).ellipse([cx - R - 30 * S, cyc - R - 30 * S, cx + R + 30 * S, cyc + R + 30 * S], fill=70)
glow = glow.filter(ImageFilter.GaussianBlur(40 * S))
img.paste(Image.new("RGB", img.size, (70, 120, 130)), (0, 0), glow)
d = ImageDraw.Draw(img)
ring = 8 * S
d.ellipse([cx - R - ring, cyc - R - ring, cx + R + ring, cyc + R + ring], fill=SURFACE)
photo = Image.open("public/me.jpeg").convert("RGB").resize((2 * R, 2 * R), Image.LANCZOS)
m = Image.new("L", (2 * R, 2 * R), 0)
ImageDraw.Draw(m).ellipse([0, 0, 2 * R - 1, 2 * R - 1], fill=255)
img.paste(photo, (cx - R, cyc - R), m)

out = img.resize((W, H), Image.LANCZOS)
out.save("public/og.jpg", quality=90, optimize=True, progressive=True)
print("saved public/og.jpg", out.size, os.path.getsize("public/og.jpg") // 1024, "KB")
