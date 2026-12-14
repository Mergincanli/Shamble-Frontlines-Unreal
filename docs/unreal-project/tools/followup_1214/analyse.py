# Reads the before (Saved/QuarterUpdate, 14 Dec 01:13) and after (Saved/FollowUp_1214) captures with the trace maps.
# 1. Sunlit brick hue per House B piece, before and after (HOW_TO_MEASURE.md rule: hue 345-45, saturation >= 0.35,
#    brightness >= 0.45; plus: the surface faces the sun and a trace to the sun is free).
# 2. Floor-colour pixels on the ground-floor slab seen through the doorways (the flicker), before and after.
# 3. Pictures for docs/level_design_01.
import json, math, os
import numpy as np
import cv2
from scipy import ndimage

PROJ = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/'
D = PROJ + 'Saved/FollowUp_1214/'
BEFORE = PROJ + 'Saved/QuarterUpdate/'
DOCS = PROJ + 'docs/level_design_01/'


def load_rgb(p):
    im = cv2.imread(p, cv2.IMREAD_COLOR)
    return cv2.cvtColor(im, cv2.COLOR_BGR2RGB)


def hsv(rgb):
    f = rgb.astype(np.float32) / 255.0
    h = cv2.cvtColor(f, cv2.COLOR_RGB2HSV)
    return h[..., 0], h[..., 1], h[..., 2]


def load_map(name):
    z = np.load(D + name + '_map.npz')
    meta = json.load(open(D + name + '_map.json'))
    return z, meta


def project(pose, W, H, P):
    loc, f, r, u = pose['loc'], pose['f'], pose['r'], pose['u']
    th = math.tan(math.radians(pose['fov']) / 2.0); tv = th * H / W
    rel = [P[k] - loc[k] for k in range(3)]
    X = sum(rel[k] * f[k] for k in range(3)); Y = sum(rel[k] * r[k] for k in range(3)); Z = sum(rel[k] * u[k] for k in range(3))
    return (Y / X / th + 1.0) * W / 2.0, (1.0 - Z / X / tv) * H / 2.0


def box_rect(pose, W, H, lo, hi):
    xs, ys = [], []
    for cx in (lo[0], hi[0]):
        for cy in (lo[1], hi[1]):
            for cz in (lo[2], hi[2]):
                x, y = project(pose, W, H, (cx, cy, cz)); xs.append(x); ys.append(y)
    return int(max(0, min(xs))), int(max(0, min(ys))), int(min(W, max(xs))), int(min(H, max(ys)))


def block_masks(z, meta):
    """Pixel-level label image: a block gets a label only when its four corner rays hit the same actor."""
    ids = z['ids']; lit = z['lit']; pts = z['pts']; s = meta['step']; W, H = meta['W'], meta['H']
    a, b, c, d = ids[:-1, :-1], ids[:-1, 1:], ids[1:, :-1], ids[1:, 1:]
    same = (a == b) & (a == c) & (a == d) & (a >= 0)
    lab = np.where(same, a, -1)
    l4 = (lit[:-1, :-1] == 1) & (lit[:-1, 1:] == 1) & (lit[1:, :-1] == 1) & (lit[1:, 1:] == 1)
    zc = np.maximum.reduce([pts[:-1, :-1, 2], pts[:-1, 1:, 2], pts[1:, :-1, 2], pts[1:, 1:, 2]])
    up = lambda m: np.kron(m, np.ones((s, s), m.dtype))[:H, :W]
    return up(lab.astype(np.int32)), up(l4.astype(np.uint8)), up(zc.astype(np.float32))


def soldier_rect(pose, W, H, pawn, margin=12):
    # the soldier stands at the same place in every picture of the follow camera: 45 cm round him, 0 to 200 cm up
    x0, y0, x1, y1 = box_rect(pose, W, H, (pawn[0] - 45, pawn[1] - 45, 0), (pawn[0] + 45, pawn[1] + 45, 200))
    return max(0, x0 - margin), max(0, y0 - margin), min(W, x1 + margin), min(H, y1 + margin)


def is_brick_wall(nm, house='B'):
    return len(nm) > 4 and nm[0] == house and nm[1:4].isdigit() and nm[4] == '_' and '_Wall_' in nm and 'Plaster' not in nm


def brick_hue(name, pawn, min_px=1500, erode=3, house='B'):
    """Brick = HOW_TO_MEASURE rule with the top of the hue band at 28 instead of 45: both pictures have a gap at
    27-29 degrees between brick (below) and stone trim, pilasters and wood (30-38). Only the brick walls of House B."""
    z, meta = load_map(name)
    W, H = meta['W'], meta['H']; pose = meta['pose']; names = meta['names']
    lab, lit, _ = block_masks(z, meta)
    sx0, sy0, sx1, sy1 = soldier_rect(pose, W, H, pawn)
    keep = np.ones((H, W), bool); keep[sy0:sy1, sx0:sx1] = False
    res = {'soldier_rect': [sx0, sy0, sx1, sy1]}
    imgs = {'before': load_rgb(BEFORE + name + '.png'), 'after': load_rgb(D + name + '_after.png')}
    # alignment of the two pictures (the house moved up 1 cm; the floor did not)
    g0 = cv2.cvtColor(imgs['before'], cv2.COLOR_RGB2GRAY).astype(np.float32)
    g1 = cv2.cvtColor(imgs['after'], cv2.COLOR_RGB2GRAY).astype(np.float32)
    (dx, dy), _ = cv2.phaseCorrelate(g0, g1)
    res['shift_after_vs_before_px'] = [round(dx, 2), round(dy, 2)]
    hs = {k: hsv(v) for k, v in imgs.items()}
    pieces = {}
    allpix = {'before': [], 'after': []}
    for idx, nm in enumerate(names):
        if not is_brick_wall(nm, house):
            continue
        m = (lab == idx) & (lit == 1) & keep
        if m.sum() < min_px:
            continue
        m = ndimage.binary_erosion(m, iterations=erode)
        row = {}
        for k in ('before', 'after'):
            h, s_, v = hs[k]
            hh = np.where(h > 180, h - 360, h)
            sel = m & (hh >= -15) & (hh < 28) & (s_ >= 0.35) & (v >= 0.45)
            n = int(sel.sum())
            if n >= min_px:
                row[k] = [round(float(np.median(hh[sel])), 1), n, round(float(np.median(s_[sel])), 3), round(float(np.median(v[sel])), 3)]
                allpix[k].append(hh[sel])
        if 'before' in row and 'after' in row:
            pieces[nm] = row
    res['pieces'] = pieces
    for k in ('before', 'after'):
        med = [p[k][0] for p in pieces.values()]
        res[k + '_range'] = [min(med), max(med)] if med else None
        if allpix[k]:
            a = np.concatenate(allpix[k])
            res[k + '_pixels_p5_p50_p95'] = [round(float(np.percentile(a, q)), 1) for q in (5, 50, 95)]
            res[k + '_pixels_iqr'] = round(float(np.percentile(a, 75) - np.percentile(a, 25)), 1)
            res[k + '_pixels'] = int(a.size)
    return res


def flicker(name, pawn, house_prefix):
    z, meta = load_map(name)
    W, H = meta['W'], meta['H']; names = meta['names']; pose = meta['pose']
    lab, _, zc = block_masks(z, meta)
    slab_ids = [i for i, nm in enumerate(names) if nm.startswith(house_prefix) and 'FloorSlab' in nm]
    m = np.isin(lab, slab_ids) & (zc < 10.0)
    sx0, sy0, sx1, sy1 = soldier_rect(pose, W, H, pawn)
    m[sy0:sy1, sx0:sx1] = False
    m = ndimage.binary_erosion(m, iterations=3)
    out = {'slab_pixels': int(m.sum()), 'slab_pieces_seen': [names[i] for i in slab_ids if (lab == i).any()]}
    for k, p in (('before', BEFORE + name + '.png'), ('after', D + name + '_after.png')):
        h, s_, v = hsv(load_rgb(p))
        paper = m & (s_ < 0.25)
        out[k + '_floor_colour_px'] = int(paper.sum())
        out[k + '_floor_colour_share'] = round(float(paper.sum()) / max(1, int(m.sum())), 4)
    return out


def sheet():
    """Doorway close-ups: before on top, after below; House B's corner entrance left, House A's front door right."""
    crops = []
    for name, lo, hi in (('houseB_turn000_corner', (4540, 5900, -10), (4900, 6260, 380)),
                         ('houseA_turn000_street', (880, 3150, -10), (1330, 3260, 380))):
        _, meta = load_map(name)
        x0, y0, x1, y1 = box_rect(meta['pose'], meta['W'], meta['H'], lo, hi)
        pad = 60
        x0, y0, x1, y1 = max(0, x0 - pad), max(0, y0 - pad), x1 + pad, y1 + pad
        b = load_rgb(BEFORE + name + '.png')[y0:y1, x0:x1]
        a = load_rgb(D + name + '_after.png')[y0:y1, x0:x1]
        crops.append((b, a, [x0, y0, x1, y1]))
    hgt = 640
    cols = []
    for b, a, _ in crops:
        sc = hgt / b.shape[0]
        rb = cv2.resize(b, (int(b.shape[1] * sc), hgt), interpolation=cv2.INTER_AREA)
        ra = cv2.resize(a, (int(a.shape[1] * sc), hgt), interpolation=cv2.INTER_AREA)
        cols.append(np.vstack([rb, np.full((12, rb.shape[1], 3), 255, np.uint8), ra]))
    sheet = np.hstack([cols[0], np.full((cols[0].shape[0], 12, 3), 255, np.uint8), cols[1]])
    for i, (txt, y) in enumerate((('before (14 Dec 01:13)', 40), ('after: houses 1 cm up, hue 0', 40 + hgt + 12))):
        cv2.putText(sheet, txt, (16, y), cv2.FONT_HERSHEY_SIMPLEX, 1.1, (255, 255, 255), 5, cv2.LINE_AA)
        cv2.putText(sheet, txt, (16, y), cv2.FONT_HERSHEY_SIMPLEX, 1.1, (20, 20, 20), 2, cv2.LINE_AA)
    cv2.imwrite(DOCS + 'quarter_zoom_floor_flicker_after.jpg', cv2.cvtColor(sheet, cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 92])
    return [c[2] for c in crops], list(sheet.shape)


def store_after():
    for name, out_name in (('houseB_turn000_corner', 'quarter_houseB_turn000_corner_hue0.jpg'),
                           ('houseA_turn000_street', 'quarter_houseA_turn000_street_hue0.jpg')):
        a = load_rgb(D + name + '_after.png')
        small = cv2.resize(a, (1920, 1080), interpolation=cv2.INTER_AREA)
        cv2.imwrite(DOCS + out_name, cv2.cvtColor(small, cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 92])


def run():
    out = {}
    out['hue_B'] = brick_hue('houseB_turn000_corner', (4543.0, 6257.0))
    out['hue_A'] = brick_hue('houseA_turn000_street', (1100.0, 3400.0), house='A')
    out['flicker_B'] = flicker('houseB_turn000_corner', (4543.0, 6257.0), 'B')
    out['flicker_A'] = flicker('houseA_turn000_street', (1100.0, 3400.0), 'A')
    out['sheet_crops'], out['sheet_shape'] = sheet()
    store_after()
    json.dump(out, open(D + 'analysis.json', 'w'), indent=1)
    return out
