# Makes public/og.jpg, the image shown when the site's link is shared.
# Run from the project folder:  python3 scripts/make-og-image.py
# Needs Pillow (pip install pillow) and the Inter Display font; set FONT_DIR
# below to wherever the Inter .otf files are on your computer.
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import random

W, H = 1200, 630
BG = (10, 10, 10)
FONT_DIR = "/usr/share/fonts/opentype/inter/"
bold = lambda s: ImageFont.truetype(FONT_DIR + "InterDisplay-Bold.otf", s)
semi = lambda s: ImageFont.truetype(FONT_DIR + "InterDisplay-SemiBold.otf", s)
medium = lambda s: ImageFont.truetype(FONT_DIR + "InterDisplay-Medium.otf", s)
regular = lambda s: ImageFont.truetype(FONT_DIR + "InterDisplay-Regular.otf", s)

S = 2  # draw at 2x, downscale at the end for smooth edges
img = Image.new("RGB", (W * S, H * S), BG)
d = ImageDraw.Draw(img)

# Dot grid across the top that fades out (echoes the site's flickering grid).
random.seed(7)
for y in range(0, 230 * S, 8 * S):
    fade = 1 - y / (230 * S)
    for x in range(0, W * S, 8 * S):
        a = int(random.uniform(0.15, 0.55) * fade * 255)
        c = tuple(int(BG[i] + (90 - BG[i]) * a / 255) for i in range(3))
        d.rectangle([x, y, x + 2 * S, y + 2 * S], fill=c)

LEFT = 80 * S
MAX_TEXT_W = 640 * S

def text_w(t, f):
    l, _, r, _ = d.textbbox((0, 0), t, font=f)
    return r - l

# Name
name_f = bold(92 * S)
d.text((LEFT, 150 * S), "Cherish Billa", font=name_f, fill=(250, 250, 250))
assert text_w("Cherish Billa", name_f) <= MAX_TEXT_W

# Subtitle
sub_f = regular(32 * S)
sub = "Data Science & AI undergrad at IIT Guwahati"
assert text_w(sub, sub_f) <= MAX_TEXT_W, text_w(sub, sub_f) / S
d.text((LEFT, 275 * S), sub, font=sub_f, fill=(163, 163, 163))

# Interests in a green-to-blue gradient
int_f = semi(28 * S)
interests = "Computer Vision  ·  Multimodal Learning  ·  VLMs"
assert text_w(interests, int_f) <= MAX_TEXT_W, text_w(interests, int_f) / S
mask = Image.new("L", img.size, 0)
ImageDraw.Draw(mask).text((LEFT, 335 * S), interests, font=int_f, fill=255)
grad = Image.new("RGB", img.size)
gd = ImageDraw.Draw(grad)
x0, x1 = LEFT, LEFT + text_w(interests, int_f)
c0, c1 = (52, 211, 153), (56, 189, 248)  # emerald-400 -> sky-400
for x in range(img.size[0]):
    t = min(1, max(0, (x - x0) / max(1, x1 - x0)))
    gd.line([(x, 0), (x, img.size[1])], fill=tuple(int(c0[i] + (c1[i] - c0[i]) * t) for i in range(3)))
img.paste(grad, (0, 0), mask)

# Badge: "● Incoming AI @ HP"
badge_f = medium(28 * S)
label = "Incoming AI @ HP"
pad_x, dot = 26 * S, 14 * S
bw = pad_x + dot + 14 * S + text_w(label, badge_f) + pad_x
bh = 58 * S
bx, by = LEFT, 410 * S
d.rounded_rectangle([bx, by, bx + bw, by + bh], radius=bh // 2, fill=(23, 23, 23), outline=(64, 64, 64), width=2 * S)
cy = by + bh // 2
d.ellipse([bx + pad_x, cy - dot // 2, bx + pad_x + dot, cy + dot // 2], fill=(16, 185, 129))
_, t, _, b = d.textbbox((0, 0), label, font=badge_f)
d.text((bx + pad_x + dot + 14 * S, cy - (t + b) // 2), label, font=badge_f, fill=(245, 245, 245))

# Site address
url_f = medium(24 * S)
d.text((LEFT, 545 * S), "persive07.github.io", font=url_f, fill=(115, 115, 115))

# Photo in a circle with a soft ring, on the right
R = 175 * S
cx, cyc = 955 * S, 330 * S
glow = Image.new("L", img.size, 0)
ImageDraw.Draw(glow).ellipse([cx - R - 30 * S, cyc - R - 30 * S, cx + R + 30 * S, cyc + R + 30 * S], fill=90)
glow = glow.filter(ImageFilter.GaussianBlur(40 * S))
img.paste(Image.new("RGB", img.size, (40, 90, 80)), (0, 0), glow)
d = ImageDraw.Draw(img)
ring = 8 * S
d.ellipse([cx - R - ring, cyc - R - ring, cx + R + ring, cyc + R + ring], fill=(38, 38, 38))
photo = Image.open("public/me.jpeg").convert("RGB").resize((2 * R, 2 * R), Image.LANCZOS)
m = Image.new("L", (2 * R, 2 * R), 0)
ImageDraw.Draw(m).ellipse([0, 0, 2 * R - 1, 2 * R - 1], fill=255)
img.paste(photo, (cx - R, cyc - R), m)

out = img.resize((W, H), Image.LANCZOS)
out.save("public/og.jpg", quality=90, optimize=True, progressive=True)
print("saved public/og.jpg", out.size)
