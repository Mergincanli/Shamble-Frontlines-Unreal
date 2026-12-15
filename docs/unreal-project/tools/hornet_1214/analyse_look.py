# Crops, numbers and the Part 1 sheet. Runs in the editor's Python (numpy, cv2, PIL).
import json, math, os
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Hornet_1214/'
CAP = ROOT + 'captures/'
DOC = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/docs/hornet/'
os.makedirs(DOC, exist_ok=True)
look = json.load(open(ROOT + 'look_results.json'))
cam = look['pose']['cam']; pitch, yaw = look['pose']['cam_rot']
W, H = 1920, 1080
f = (H / 2) / math.tan(math.radians(6.5))
cp, sp = math.cos(math.radians(pitch)), math.sin(math.radians(pitch))
cy, sy = math.cos(math.radians(yaw)), math.sin(math.radians(yaw))
fwd = np.array([cp * cy, cp * sy, sp]); right = np.array([-sy, cy, 0.0]); up = np.cross(fwd, right) * -1
up = np.array([-sp * cy, -sp * sy, cp])

def proj(p):
    d = np.array(p) - np.array(cam)
    X, Y, Z = d @ fwd, d @ right, d @ up
    return W / 2 + f * Y / X, H / 2 - f * Z / X

def box(loc, yawdeg=26.0, m=14):
    c, s = math.cos(math.radians(yawdeg)), math.sin(math.radians(yawdeg))
    pts = []
    for x in (-145, 161):
        for y in (-51, 51):
            for z in (0, 306):
                pts.append(proj((loc[0] + c * x - s * y, loc[1] + s * x + c * y, z)))
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    return int(min(xs) - m), int(min(ys) - m), int(max(xs) + m), int(max(ys) + m)

hs = {n: l for n, l in look['hornets']}
B = {n: box(l) for n, l in hs.items()}
out = {'boxes': B}

def img(n):
    return np.asarray(Image.open(CAP + n + '.png').convert('RGB'))

def sharp(a):
    g = cv2.cvtColor(a, cv2.COLOR_RGB2GRAY)
    return float(cv2.Laplacian(g, cv2.CV_64F).var())

def crop(a, b):
    return a[max(0, b[1]):b[3], max(0, b[0]):b[2]]

# 2048 against 1024 on H2
a2 = crop(img('p1_as_it_is_2048'), B['TMP_Hornet_2']); a1 = crop(img('p1_as_it_is_1024'), B['TMP_Hornet_2'])
out['sharpness_2048_1024'] = [round(sharp(a2)), round(sharp(a1))]
out['mean_abs_diff_2048_1024'] = round(float(np.abs(a2.astype(int) - a1.astype(int)).mean()), 2)
# halftone/glints: mean colour of the two Hornets, and how many pixels changed
hg = img('p1_halftone_glints_1_left_0_right')
out['halftone_on_mean'] = [round(v, 1) for v in crop(hg, B['TMP_Hornet_1']).reshape(-1, 3).mean(0)]
out['halftone_off_mean'] = [round(v, 1) for v in crop(hg, B['TMP_Hornet_2']).reshape(-1, 3).mean(0)]
# the sheet: crops at 2x
try:
    font = ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', 22)
except Exception:
    font = ImageFont.load_default()
rows = [
    ('As it is: auto level (LOD1 at this camera), textures 2048, stencil 2', [('p1_as_it_is_2048', 'TMP_Hornet_2', '2048')]),
    ('Textures 2048 (left) and 1024 (right), same frame', [('p1_as_it_is_2048', 'TMP_Hornet_2', '2048'), ('p1_as_it_is_1024', 'TMP_Hornet_2', '1024')]),
    ('LOD0, LOD1, LOD2 forced', [('p1_lod0_lod1_lod2', 'TMP_Hornet_1', 'LOD0'), ('p1_lod0_lod1_lod2', 'TMP_Hornet_2', 'LOD1'), ('p1_lod0_lod1_lod2', 'TMP_Hornet_3', 'LOD2')]),
    ('Custom stencil 2 (left) and 4 (right)', [('p1_stencil2_left_stencil4_right', 'TMP_Hornet_1', 'stencil 2'), ('p1_stencil2_left_stencil4_right', 'TMP_Hornet_2', 'stencil 4')]),
    ('Halftone and glints at 1 (left) and at 0 (right)', [('p1_halftone_glints_1_left_0_right', 'TMP_Hornet_1', 'both 1'), ('p1_halftone_glints_1_left_0_right', 'TMP_Hornet_2', 'both 0')]),
]
cache = {}
tiles = []
for title, items in rows:
    ims = []
    for cap, h, lab in items:
        if cap not in cache: cache[cap] = img(cap)
        c = crop(cache[cap], B[h])
        im = Image.fromarray(c).resize((c.shape[1] * 2, c.shape[0] * 2), Image.NEAREST)
        d = ImageDraw.Draw(im); d.rectangle((0, 0, 140, 30), fill=(20, 20, 20)); d.text((6, 3), lab, fill=(255, 255, 255), font=font)
        ims.append(im)
    tiles.append((title, ims))
Wsh = max(sum(i.width for i in ims) + 10 * (len(ims) - 1) for _, ims in tiles)
Hsh = sum(36 + max(i.height for i in ims) + 10 for _, ims in tiles)
sheet = Image.new('RGB', (Wsh, Hsh), (30, 30, 30))
d = ImageDraw.Draw(sheet)
y = 0
for title, ims in tiles:
    d.text((8, y + 6), title, fill=(240, 240, 240), font=font)
    y += 36
    x = 0
    for im in ims:
        sheet.paste(im, (x, y)); x += im.width + 10
    y += max(i.height for i in ims) + 10
sheet.save(DOC + 'hornet_look_sheet.jpg', quality=90)
Image.open(CAP + 'p1_as_it_is_2048.png').convert('RGB').save(DOC + 'hornet_as_it_is.jpg', quality=90)
out['sheet'] = (Wsh, Hsh)
json.dump(out, open(ROOT + 'look_analysis.json', 'w'), indent=1)
RESULT = out
