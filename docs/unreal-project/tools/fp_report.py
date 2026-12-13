# Turns the result files of fp_tools.py into the tables, the CSV and the before/after images of docs/FOLIAGE_POPPING.md.
# Reads only the JSON and JPG files in Saved/FoliagePopping; it does not need a Play session.
#
# One rule set for every run:
#   - a piece is judged in a frame only when its stencil is readable there (not under a number label),
#   - at least a quarter of its solid sample points are unoccluded and not shared with another foliage piece,
#   - "drawn" = at least half of those points show foliage at the piece's own depth, "missing" = at most 15%.
import json, os, math, csv
from collections import Counter, defaultdict
import numpy as np
import cv2

ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/FoliagePopping'
DOCS = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/docs/foliage_popping'
CODES = ['out', 'hidden', 'drawn', 'missing', 'partial', 'overlap', 'edge-on', 'label', 'little']
SPOTS = ('street', 'doorway', 'inside')


def settled(name):
    return json.load(open('%s/%s/result.json' % (ROOT, name)))


def moving(name, spot):
    return json.load(open('%s/%s/result_%s.json' % (ROOT, name, spot)))


def status(P, s, i):
    c = s['status'][i]
    if c in (2, 3, 4):
        if s['basis'][i] != 1:
            return 7
        if s['n_judged'][i] < max(8, 0.25 * P[i]['n_solid']):
            return 8
    return c


def steps_of(res):
    return [s for s in res['steps'] if s.get('pose_ok', True)]


def counts(res, spot=None):
    P = res['pieces']
    t = Counter()
    for s in steps_of(res):
        if spot and s['spot'] != spot:
            continue
        for i in range(len(P)):
            t[(P[i]['kind'], CODES[status(P, s, i)])] += 1
    return {k: {c: t[(k, c)] for c in ('drawn', 'missing', 'partial')} for k in ('moss', 'leaf', 'placed')}


def distances(res, kind, spot=None):
    P = res['pieces']
    dr = []; mi = []
    for s in steps_of(res):
        if spot and s['spot'] != spot:
            continue
        for i in range(len(P)):
            if P[i]['kind'] != kind:
                continue
            c = status(P, s, i)
            if c == 2:
                dr.append(s['dist_o'][i])
            elif c == 3:
                mi.append(s['dist_o'][i])
    return {'drawn_n': len(dr), 'missing_n': len(mi), 'nearest_drawn': min(dr) if dr else None, 'farthest_drawn': max(dr) if dr else None,
            'nearest_missing': min(mi) if mi else None, 'farthest_missing': max(mi) if mi else None}


def pops(res):
    """A piece going drawn -> missing or missing -> drawn between two consecutive judged frames (at most 2 frames apart)."""
    P = res['pieces']
    out = []
    st = steps_of(res)
    for i in range(len(P)):
        seq = [(s['k'], status(P, s, i), s['dist_o'][i]) for s in st]
        seq = [x for x in seq if x[1] in (2, 3)]
        for a, b in zip(seq, seq[1:]):
            if a[1] != b[1] and b[0] - a[0] <= 2:
                out.append({'piece': P[i]['id'], 'frame_a': a[0], 'state_a': CODES[a[1]], 'dist_a': a[2], 'frame_b': b[0], 'state_b': CODES[b[1]], 'dist_b': b[2]})
    return out


def pixel_series(res):
    f = np.array([s['frame']['fol_px'] for s in res['steps']], dtype=np.float64)
    d1 = np.abs(np.diff(f))
    d2 = np.abs(f[2:] - 2 * f[1:-1] + f[:-2]) / 2.0          # distance of a frame from the mean of its two neighbours
    return {'min': int(f.min()), 'max': int(f.max()), 'mean': int(f.mean()), 'max_step': int(d1.max()), 'max_dip_or_spike': int(d2.max()),
            'series': [int(x) for x in f]}


def not_drawn_list(res, groups=('A', 'B'), codes=(3, 4)):
    P = res['pieces']
    rows = []
    for s in steps_of(res):
        for i in range(len(P)):
            if P[i]['group'] in groups:
                c = status(P, s, i)
                if c in codes:
                    rows.append({'spot': s['spot'], 'step': s['k'], 'turn_deg': round(s['pose']['turn_deg'], 1), 'piece': P[i]['id'], 'kind': P[i]['kind'],
                                 'state': CODES[c], 'share_of_solid_points_drawn': s['ratio'][i], 'points_judged': s['n_judged'][i], 'distance_m': s['dist_o'][i]})
    return rows


def per_step(res):
    """One row per step: what is inside the picture and judged, by state."""
    P = res['pieces']
    rows = []
    for s in steps_of(res):
        r = {'spot': s['spot'], 'step': s['k'], 'turn_deg': round(s['pose']['turn_deg'], 1), 'fol_px': s['frame']['fol_px']}
        for kind in ('moss', 'leaf', 'placed'):
            st = [(status(P, s, i), s['dist_o'][i]) for i in range(len(P)) if P[i]['kind'] == kind]
            miss = [d for c, d in st if c == 3]
            r[kind + '_drawn'] = sum(1 for c, d in st if c == 2)
            r[kind + '_missing'] = len(miss)
            r[kind + '_partial'] = sum(1 for c, d in st if c == 4)
            r[kind + '_missing_min_m'] = min(miss) if miss else None
            r[kind + '_missing_max_m'] = max(miss) if miss else None
            r[kind + '_not_judged'] = sum(1 for c, d in st if c in (5, 6, 7, 8))
            r[kind + '_hidden'] = sum(1 for c, d in st if c == 1)
        rows.append(r)
    return rows


def write_csv(path, rows):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if not rows:
        open(path, 'w').write('')
        return
    with open(path, 'w', newline='') as fh:
        w = csv.DictWriter(fh, fieldnames=list(rows[0].keys()))
        w.writeheader()
        for r in rows:
            w.writerow(r)


def coverage(runs):
    """Per painted instance: in how many judged frames it was drawn, missing, or never visible."""
    P = runs[0]['pieces']
    drawn = defaultdict(int); missing = defaultdict(int); visible = defaultdict(int); infr = defaultdict(int)
    for res in runs:
        for s in steps_of(res):
            for i in range(len(P)):
                if P[i]['group'] != 'A':
                    continue
                c = status(P, s, i)
                if c == 2: drawn[i] += 1
                if c == 3: missing[i] += 1
                if c not in (0, 1): visible[i] += 1
                if c != 0: infr[i] += 1
    A = [i for i in range(len(P)) if P[i]['group'] == 'A']
    return {'instances': len(A), 'confirmed_drawn': sum(1 for i in A if drawn[i] > 0), 'ever_missing': [P[i]['id'] for i in A if missing[i] > 0],
            'never_confirmed': [{'piece': P[i]['id'], 'origin': [round(v) for v in P[i]['origin']], 'frames_in_picture': infr[i], 'frames_partly_visible': visible[i]} for i in A if drawn[i] == 0]}


def label(img, text):
    cv2.rectangle(img, (0, 0), (img.shape[1], 30), (255, 255, 255), -1)
    cv2.putText(img, text, (10, 22), cv2.FONT_HERSHEY_SIMPLEX, 0.65, (20, 20, 20), 2, cv2.LINE_AA)
    return img


def side_by_side(before_run, after_run, spot, step, out_name, crop=None, zoom=1.0, moving_runs=False):
    """before | after for one step. crop = (x0, y0, x1, y1) in frame pixels, or None for the whole frame at half size."""
    a = cv2.imread('%s/%s/%s_%03d.jpg' % (ROOT, before_run, spot, step))
    b = cv2.imread('%s/%s/%s_%03d.jpg' % (ROOT, after_run, spot, step))
    if crop:
        x0, y0, x1, y1 = crop
        a = a[y0:y1, x0:x1]; b = b[y0:y1, x0:x1]
        a = cv2.resize(a, None, fx=zoom, fy=zoom, interpolation=cv2.INTER_CUBIC); b = cv2.resize(b, None, fx=zoom, fy=zoom, interpolation=cv2.INTER_CUBIC)
    else:
        a = cv2.resize(a, (960, 540), interpolation=cv2.INTER_AREA); b = cv2.resize(b, (960, 540), interpolation=cv2.INTER_AREA)
    gap = np.full((a.shape[0], 8, 3), 255, np.uint8)
    img = np.hstack([label(a, 'BEFORE  cull distance 2500-4000 / 1200-2000'), gap, label(b, 'AFTER  cull distance 0-0')])
    os.makedirs(DOCS, exist_ok=True)
    cv2.imwrite('%s/%s' % (DOCS, out_name), img, [cv2.IMWRITE_JPEG_QUALITY, 90])
    return img.shape


def painted_box(res, spot, step, pad=60):
    """Frame box around the painted pieces that are drawn in this step (used to pick the zoomed crop)."""
    P = res['pieces']
    s = [x for x in res['steps'] if x['spot'] == spot and x['k'] == step][0]
    H = s['frame'].get('height', 1080); W = 1920
    fpx = (H / 2.0) / math.tan(math.radians(6.5))
    c = np.array(s['pose']['loc']); f = np.array(s['pose']['f']); r = np.array(s['pose']['r']); u = np.array(s['pose']['u'])
    pts = []
    for i in range(len(P)):
        if P[i]['group'] == 'A' and status(P, s, i) == 2:
            rel = np.array(P[i]['origin']) - c
            X = rel @ f
            pts.append((W / 2 + fpx * (rel @ r) / X, H / 2 - fpx * (rel @ u) / X))
    if not pts:
        return None
    pts = np.array(pts)
    x0 = int(max(0, pts[:, 0].min() - pad)); x1 = int(min(W, pts[:, 0].max() + pad)); y0 = int(max(0, pts[:, 1].min() - pad)); y1 = int(min(H, pts[:, 1].max() + pad))
    return (x0, y0, x1, y1), len(pts)
