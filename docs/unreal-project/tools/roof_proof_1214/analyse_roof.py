# Roof paint proof: numbers and the sheet. Reads the six captures and the two ray maps (roof_map.py). No Play needed.
# Everything is measured at the game's own size: the 3840x2160 captures halved to 1920x1080.
import json, math
import numpy as np
import cv2
from scipy import ndimage

D = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/RoofProof_1214/'
DOCS = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/docs/level_design_01/'
SPOTS = ('houseB_turn090_roof', 'shelf_roofs_turn000')
VERS = ('current', 'A', 'B')
LABEL = {'current': 'current  (T_Kit_QuarterRoof)', 'A': 'A  (Proof A, green #75988A)', 'B': 'B  (Proof B, sage #8DA68F)'}


def load(spot, v, half=True):
    im = cv2.cvtColor(cv2.imread(D + spot + '_' + v + '.png'), cv2.COLOR_BGR2RGB)
    return cv2.resize(im, (1920, 1080), interpolation=cv2.INTER_AREA) if half else im


def masks(spot):
    """Masks at 1920x1080 from the ray map (grid every 8 px of 3840 = every 4 px here); a block counts when its
    four corner rays agree."""
    z = np.load(D + spot + '_map.npz'); meta = json.load(open(D + spot + '_map.json'))
    roof, lit, nrm, ids = z['roof'], z['lit'], z['nrm'], z['ids']
    def agree(a):
        return (a[:-1, :-1] == a[:-1, 1:]) & (a[:-1, :-1] == a[1:, :-1]) & (a[:-1, :-1] == a[1:, 1:])
    nz = nrm[..., 2]
    slope = (roof == 1) & (nz > 0.2) & (nz < 0.95)
    deck = (roof == 1) & (nz >= 0.95)
    def blk(m):
        b = agree(m.astype(np.int8)) & m[:-1, :-1]
        return np.kron(b, np.ones((4, 4), bool))[:1080, :1920]
    out = {'slope': blk(slope), 'deck': blk(deck), 'roof': blk(roof == 1),
           'slope_lit': blk(slope & (lit == 1)), 'slope_shaded': blk(slope & (lit == 0)),
           'deck_lit': blk(deck & (lit == 1))}
    # internal roof edges (hips, the rim round the deck): roof points whose neighbour's surface turns by > 20 degrees
    n = nrm / np.maximum(np.linalg.norm(nrm, axis=-1, keepdims=True), 1e-6)
    turn = np.zeros(roof.shape, bool)
    for dy, dx in ((0, 1), (1, 0)):
        a = n[:n.shape[0] - dy, :n.shape[1] - dx]; b = n[dy:, dx:]
        t = (np.sum(a * b, -1) < math.cos(math.radians(20))) & (roof[:roof.shape[0] - dy, :roof.shape[1] - dx] == 1) & (roof[dy:, dx:] == 1)
        turn[:t.shape[0], :t.shape[1]] |= t
    out['roof_turns'] = np.kron(turn[:-1, :-1], np.ones((4, 4), bool))[:1080, :1920]
    # the soldier stands in the shelf picture: leave his box out (he is hidden behind the house in the other)
    pose = meta['pose']; pawn = meta['pawn']
    th = math.tan(math.radians(pose['fov']) / 2.0); tv = th * 1080 / 1920
    xs, ys = [], []
    for cx in (pawn[0] - 45, pawn[0] + 45):
        for cy in (pawn[1] - 45, pawn[1] + 45):
            for cz in (0.0, 200.0):
                rel = [cx - pose['loc'][0], cy - pose['loc'][1], cz - pose['loc'][2]]
                X = sum(rel[k] * pose['f'][k] for k in range(3)); Y = sum(rel[k] * pose['r'][k] for k in range(3)); Z = sum(rel[k] * pose['u'][k] for k in range(3))
                if X > 0:
                    xs.append((Y / X / th + 1) * 960); ys.append((1 - Z / X / tv) * 540)
    keep = np.ones((1080, 1920), bool)
    if xs:
        x0, x1, y0, y1 = int(min(xs)) - 8, int(max(xs)) + 8, int(min(ys)) - 8, int(max(ys)) + 8
        keep[max(0, y0):max(0, y1), max(0, x0):max(0, x1)] = False
    for k in list(out.keys()):
        out[k] = out[k] & keep
    return out


def luma(rgb):
    return 0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]


def med_rgb(rgb, m):
    m = ndimage.binary_erosion(m, iterations=1)
    if m.sum() < 50:
        return None
    p = rgb[m]
    return [int(np.median(p[:, 0])), int(np.median(p[:, 1])), int(np.median(p[:, 2])), int(m.sum())]


def hexs(c):
    return '#%02X%02X%02X' % tuple(c[:3]) if c else None


def lines(rgb, m):
    """Thin dark lines: black-hat (closing minus image) of the brightness with a 7 px square, on lit slope pixels."""
    L = luma(rgb.astype(np.float32))
    bh = cv2.morphologyEx(L, cv2.MORPH_BLACKHAT, np.ones((7, 7), np.uint8))
    mm = ndimage.binary_erosion(m, iterations=4)
    v = bh[mm]
    return {'px': int(mm.sum()), 'dark_line_share_10': round(float((v > 10).mean()), 4), 'dark_line_share_20': round(float((v > 20).mean()), 4),
            'mean_depth_of_lines': round(float(v[v > 10].mean()), 1) if (v > 10).any() else 0.0}


def rust(rgb, m):
    """Rust: orange-brown pixels on the slopes (hue 5-40 degrees, saturation >= 0.30, not dark)."""
    f = rgb.astype(np.float32) / 255.0
    h, s, val = cv2.split(cv2.cvtColor(f, cv2.COLOR_RGB2HSV))
    mm = ndimage.binary_erosion(m, iterations=2)
    r = mm & (h >= 5) & (h <= 40) & (s >= 0.30) & (val >= 0.25)
    lab, n = ndimage.label(r)
    sizes, lengths = [], []
    for sl in ndimage.find_objects(lab):
        if sl is None:
            continue
        hgt = sl[0].stop - sl[0].start; wid = sl[1].stop - sl[1].start
        sizes.append(hgt * wid); lengths.append(max(hgt, wid))
    lengths = np.array(lengths) if lengths else np.zeros(0)
    return {'rust_share': round(float(r.sum()) / max(1, int(mm.sum())), 4), 'pieces': int(n),
            'longest_px_median': float(np.median(lengths)) if lengths.size else 0.0,
            'pieces_8px_or_longer': int((lengths >= 8).sum()), 'pieces_3px_or_shorter': int((lengths <= 3).sum())}


def edges(rgb, M):
    """Outline: brightness of the roof band within 3 px of where the roof ends, against the band just outside it;
    and the internal turns of the roof surface (hips, the rim round the deck) against the slope next to them."""
    L = luma(rgb.astype(np.float32))
    roof = M['roof']
    inner = roof & ~ndimage.binary_erosion(roof, iterations=3)
    outer = ndimage.binary_dilation(roof, iterations=3) & ~roof
    turns = ndimage.binary_dilation(M['roof_turns'], iterations=1) & roof
    near = ndimage.binary_dilation(turns, iterations=6) & ~turns & M['slope']
    return {'roof_edge_band': round(float(L[inner].mean()), 1), 'outside_band': round(float(L[outer].mean()), 1),
            'step_at_outline': round(float(L[outer].mean() - L[inner].mean()), 1),
            'turns_band': round(float(L[turns].mean()), 1), 'slope_next_to_turns': round(float(L[near].mean()), 1),
            'turns_darker_by': round(float(L[near].mean() - L[turns].mean()), 1)}


def sheet():
    cw, ch = 1280, 720
    head = 70
    rows = []
    for spot in SPOTS:
        cells = [cv2.resize(load(spot, v, half=False), (cw, ch), interpolation=cv2.INTER_AREA) for v in VERS]
        gap = np.full((ch, 12, 3), 255, np.uint8)
        rows.append(np.hstack([cells[0], gap, cells[1], gap, cells[2]]))
    width = rows[0].shape[1]
    top = np.full((head, width, 3), 255, np.uint8)
    for i, v in enumerate(VERS):
        cv2.putText(top, LABEL[v], (i * (cw + 12) + 16, 48), cv2.FONT_HERSHEY_SIMPLEX, 1.25, (25, 25, 25), 2, cv2.LINE_AA)
    parts = [top]
    for k, r in enumerate(rows):
        parts.append(r)
        if k == 0:
            parts.append(np.full((12, width, 3), 255, np.uint8))
    s = np.vstack(parts)
    for k, txt in enumerate(('House B roof, turn 90 (soldier hidden behind the house at (6408, 6330))', 'Shelf roof rows, turn 0 (soldier at (-300, -5150))')):
        y = head + k * (ch + 12) + ch - 18
        cv2.putText(s, txt, (16, y), cv2.FONT_HERSHEY_SIMPLEX, 0.9, (255, 255, 255), 5, cv2.LINE_AA)
        cv2.putText(s, txt, (16, y), cv2.FONT_HERSHEY_SIMPLEX, 0.9, (25, 25, 25), 2, cv2.LINE_AA)
    cv2.imwrite(DOCS + 'roof_proof_sheet.jpg', cv2.cvtColor(s, cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 90])
    return list(s.shape)


def zoom():
    """Game-size (1920x1080) crops of one slope per spot, for looking at seams and rust; not for the docs."""
    out = []
    for spot, box in (('houseB_turn090_roof', (0, 560, 760, 1080)), ('shelf_roofs_turn000', (520, 420, 1120, 840))):
        x0, y0, x1, y1 = box
        out.append(np.hstack([load(spot, v)[y0:y1, x0:x1] for v in VERS]))
    w = max(o.shape[1] for o in out)
    out = [np.pad(o, ((0, 6), (0, w - o.shape[1]), (0, 0)), constant_values=255) for o in out]
    cv2.imwrite(D + 'zoom_game_size.png', cv2.cvtColor(np.vstack(out), cv2.COLOR_RGB2BGR))


def run():
    res = {}
    for spot in SPOTS:
        M = masks(spot)
        rs = {'mask_px': {k: int(v.sum()) for k, v in M.items()}}
        for v in VERS:
            rgb = load(spot, v)
            lit = med_rgb(rgb, M['slope_lit']); sh = med_rgb(rgb, M['slope_shaded']); dk = med_rgb(rgb, M['deck_lit'])
            sharp = cv2.Laplacian(cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY), cv2.CV_64F)[ndimage.binary_erosion(M['slope'], iterations=4)].var()
            rs[v] = {'slope_lit': lit, 'slope_lit_hex': hexs(lit), 'slope_shaded': sh, 'slope_shaded_hex': hexs(sh),
                     'deck_lit': dk, 'deck_lit_hex': hexs(dk), 'slope_sharpness': round(float(sharp), 1),
                     'lines': lines(rgb, M['slope_lit']), 'rust': rust(rgb, M['slope']), 'edges': edges(rgb, M)}
        res[spot] = rs
    res['sheet_shape'] = sheet()
    zoom()
    json.dump(res, open(D + 'roof_analysis.json', 'w'), indent=1)
    return res
