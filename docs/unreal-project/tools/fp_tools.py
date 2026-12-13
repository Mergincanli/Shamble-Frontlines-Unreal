# Foliage popping measurement tools (run inside the Unreal editor's Python, in Play).
#
# What it does, per camera step:
#   1. turns the Shamble follow camera with its debug cursor (the middle-mouse drag path), waits until it has settled
#   2. takes a 1920 x 1080 HighResShot of the Play view with three buffer dumps of the same frame:
#      SceneDepthWorldUnits, CustomDepthWorldUnits, CustomStencil
#   3. for every foliage piece (183 painted instances = group A, 10 placed actors = group B) projects sample points
#      of its mesh into the frame and classifies each: outside the frame / hidden behind something / drawn / not drawn
#
# A sample counts as "drawn" when the custom stencil at its pixel is 3 (foliage), the custom depth there matches the
# sample's own depth, and that surface is the visible one. The stencil view prints a number label in every 96 x 54
# cell; pixels under a label have no readable stencil, so they are judged by custom depth alone and marked.
import unreal, math, os, glob, zlib, struct, json, time, sys, traceback, types
import numpy as np
from scipy import ndimage
from scipy.spatial import cKDTree
from PIL import Image
import cv2

ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/FoliagePopping'
W, H = 1920, 1080
VFOV = 13.0
FPX = (H / 2.0) / math.tan(math.radians(VFOV) / 2.0)
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
CELL_W, CELL_H = 96, 54
TARGETS = ('SceneDepthWorldUnits', 'CustomDepthWorldUnits', 'CustomStencil')
SPOTS = {'street': (440.0, -500.0), 'doorway': (440.0, 1020.0), 'inside': (440.0, 1240.0)}

st = sys.modules.get('_fp_state') or types.ModuleType('_fp_state')
sys.modules['_fp_state'] = st


# ----------------------------------------------------------------------------------------------------- game access
def game():
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    pc = unreal.GameplayStatics.get_player_controller(w, 0)
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    comp = [c for c in pawn.get_components_by_class(unreal.ActorComponent) if c.get_name().startswith('ShambleCamera')][0]
    cam = pawn.get_components_by_class(unreal.CameraComponent)[0]
    return w, pc, pawn, comp, cam


def cc(cmd):
    w, pc, _, _, _ = game()
    unreal.SystemLibrary.execute_console_command(w, cmd, pc)


def v3(v):
    return [v.x, v.y, v.z]


def cam_pose():
    w, pc, pawn, comp, cam = game()
    pcm = pc.player_camera_manager
    l = pcm.get_camera_location(); r = pcm.get_camera_rotation()
    f = unreal.MathLibrary.get_forward_vector(r); rt = unreal.MathLibrary.get_right_vector(r); u = unreal.MathLibrary.get_up_vector(r)
    cl = cam.get_world_location()
    return {'loc': v3(l), 'rot': [r.pitch, r.yaw, r.roll], 'f': v3(f), 'r': v3(rt), 'u': v3(u), 'comp_loc': v3(cl),
            'fov': pcm.get_fov_angle(), 'turn_deg': math.degrees(comp.get_editor_property('Turn')),
            'pawn': v3(pawn.get_actor_location())}


# ------------------------------------------------------------------------------------------------------ EXR reader
def read_exr(path):
    """Minimal OpenEXR reader for what Unreal writes here: scanline, ZIP (16 lines per block) or none, half or float."""
    with open(path, 'rb') as f:
        data = f.read()
    pos = 8
    chans = []; comp = None; dw = None
    while True:
        end = data.index(b'\0', pos); name = data[pos:end].decode(); pos = end + 1
        if name == '':
            break
        end = data.index(b'\0', pos); typ = data[pos:end].decode(); pos = end + 1
        size = struct.unpack('<I', data[pos:pos + 4])[0]; pos += 4
        val = data[pos:pos + size]; pos += size
        if typ == 'chlist':
            p = 0
            while val[p] != 0:
                e = val.index(b'\0', p); cn = val[p:e].decode(); p = e + 1
                pt = struct.unpack('<i', val[p:p + 4])[0]; p += 16
                chans.append((cn, pt))
        elif typ == 'compression':
            comp = val[0]
        elif name == 'dataWindow':
            dw = struct.unpack('<4i', val)
    w = dw[2] - dw[0] + 1; h = dw[3] - dw[1] + 1
    lines_per = {0: 1, 2: 1, 3: 16}[comp]
    nchunks = (h + lines_per - 1) // lines_per
    offs = struct.unpack('<%dQ' % nchunks, data[pos:pos + 8 * nchunks])
    bpp = [2 if pt == 1 else 4 for _, pt in chans]
    line_bytes = w * sum(bpp)
    out = {cn: np.zeros((h, w), dtype=np.float32) for cn, _ in chans}
    for o in offs:
        y, sz = struct.unpack('<ii', data[o:o + 8])
        raw = data[o + 8:o + 8 + sz]
        nl = min(lines_per, h - y)
        if comp != 0 and sz < nl * line_bytes:
            t = np.frombuffer(zlib.decompress(raw), dtype=np.uint8).astype(np.int64)
            t[1:] -= 128
            t = (np.cumsum(t) & 0xff).astype(np.uint8)
            half = (len(t) + 1) // 2
            buf = np.empty(len(t), dtype=np.uint8)
            buf[0::2] = t[:half]; buf[1::2] = t[half:]
        else:
            buf = np.frombuffer(raw, dtype=np.uint8)
        buf = buf.reshape(nl, line_bytes)
        x = 0
        for (cn, pt), b in zip(chans, bpp):
            seg = np.ascontiguousarray(buf[:, x:x + w * b]); x += w * b
            dt = np.dtype('<f2') if pt == 1 else (np.dtype('<f4') if pt == 2 else np.dtype('<u4'))
            out[cn][y:y + nl] = seg.view(dt).reshape(nl, w).astype(np.float32)
    return out


# ------------------------------------------------------------------------------------------------- stencil decoding
def decode_stencil(se):
    r, g, b = se['R'], se['G'], se['B']
    black = (r < 5e-4) & (g < 5e-4) & (b < 5e-4)
    s3 = (r < 0.02) & (g > 1.15) & (g < 1.32) & (b > 0.38) & (b < 0.52)
    s4 = (r > 0.80) & (r < 0.95) & (g < 0.02) & (b < 0.15)
    s2 = (np.abs(r - 0.239) < 0.02) & (np.abs(g - 0.956) < 0.03) & (b > 0.9)
    other = ~(black | s3 | s4 | s2)          # label digits, or a stencil value other than 0, 2, 3, 4
    return black, s2, s3, s4, other


def calibrate_labels(stencil_exr):
    """Finds where in each 96 x 54 cell the number label sits, from a frame with a large stencil-4 area."""
    black, s2, s3, s4, other = decode_stencil(read_exr(stencil_exr))
    solid = ndimage.binary_fill_holes(s4 | other | s3)
    inner = ndimage.binary_erosion(solid, iterations=30)
    ys, xs = np.nonzero(inner)
    lab = (black | other)[ys, xs]
    tot = np.zeros((CELL_H, CELL_W)); hit = np.zeros((CELL_H, CELL_W))
    np.add.at(tot, (ys % CELL_H, xs % CELL_W), 1)
    np.add.at(hit, (ys % CELL_H, xs % CELL_W), lab)
    frac = hit / np.maximum(tot, 1)
    box = frac > 0.5
    np.save(ROOT + '/label_box.npy', box)
    rows = np.nonzero(box.any(1))[0]; cols = np.nonzero(box.any(0))[0]
    return {'box_px': int(box.sum()), 'rows': [int(rows.min()), int(rows.max())], 'cols': [int(cols.min()), int(cols.max())],
            'cover': float(box.mean()), 'min_tot': float(tot.min())}


def label_mask(other):
    """Pixels whose stencil cannot be read because a number label is drawn over them."""
    box = np.load(ROOT + '/label_box.npy')
    # 3 px margin: the labels sit on a 20 x 20 grid of the frame, so in a frame that is not exactly 1080 rows
    # high (the Play window is 1082) they drift by up to 2 px against the 96 x 54 lattice calibrated at 1080
    box = ndimage.binary_dilation(box, iterations=3)
    ys, xs = np.nonzero(other)
    hh, ww = other.shape
    ny, nx = 1080 // CELL_H + 3, ww // CELL_W + 3
    has = np.zeros((ny, nx), dtype=bool)
    ys1080 = (ys * (1080.0 / hh)).astype(np.int64)
    has[ys1080 // CELL_H + 1, xs // CELL_W + 1] = True
    yy, xx = np.mgrid[0:hh, 0:ww]
    yy = (yy * (1080.0 / hh)).astype(np.int64)
    unknown = box[yy % CELL_H, xx % CELL_W] & has[yy // CELL_H + 1, xx // CELL_W + 1]
    return unknown | other


# ---------------------------------------------------------------------------------------------------------- pieces
_mesh_cache = {}


_alpha_cache = {}
TEX_OF = {'M_Fol_Ivy': 'T_Kit_Ivy', 'M_Fol_VinedMoss': 'T_Kit_VinedMoss'}
SOLID, CLEAR = 0.6, 0.15


def alpha_map(tex):
    """Opacity (alpha) of a foliage atlas, exported to ROOT/tex/<name>.tga, averaged over 16 x 16 texels: about what
    the renderer samples at this camera's distance. Both foliage materials clip at 0.333."""
    if tex not in _alpha_cache:
        im = np.asarray(Image.open('%s/tex/%s.tga' % (ROOT, tex)).convert('RGBA'))[:, :, 3].astype(np.float32) / 255.0
        _alpha_cache[tex] = cv2.blur(im, (16, 16))
    return _alpha_cache[tex]


def mesh_samples(sm, n):
    """n random points on the mesh surface, with the atlas opacity under each: (points, box centre, vertices, alpha)."""
    key = (sm.get_path_name(), n)
    if key in _mesh_cache:
        return _mesh_cache[key]
    verts = []; tris = []; uvs = []; base = 0
    for s in range(sm.get_num_sections(0)):
        r = unreal.ProceduralMeshLibrary.get_section_from_static_mesh(sm, 0, s)
        v = np.array([[p.x, p.y, p.z] for p in r[0]], dtype=np.float64)
        t = np.array(list(r[1]), dtype=np.int64).reshape(-1, 3) + base
        verts.append(v); tris.append(t); base += len(v)
        uvs.append(np.array([[p.x, p.y] for p in r[3]], dtype=np.float64))
    V = np.concatenate(verts); T = np.concatenate(tris); UV = np.concatenate(uvs)
    a, b, c = V[T[:, 0]], V[T[:, 1]], V[T[:, 2]]
    area = 0.5 * np.linalg.norm(np.cross(b - a, c - a), axis=1)
    rng = np.random.default_rng(12345)
    idx = rng.choice(len(T), size=n, p=area / area.sum())
    u = rng.random(n); v = rng.random(n)
    flip = u + v > 1; u[flip] = 1 - u[flip]; v[flip] = 1 - v[flip]
    P = a[idx] + (b[idx] - a[idx]) * u[:, None] + (c[idx] - a[idx]) * v[:, None]
    ua, ub, uc = UV[T[idx, 0]], UV[T[idx, 1]], UV[T[idx, 2]]
    uv = ua + (ub - ua) * u[:, None] + (uc - ua) * v[:, None]
    am = alpha_map(TEX_OF[sm.static_materials[0].material_interface.get_name()])
    th, tw = am.shape
    alpha = am[np.floor(uv[:, 1] * th).astype(np.int64) % th, np.floor(uv[:, 0] * tw).astype(np.int64) % tw]
    center = (V.min(0) + V.max(0)) / 2
    _mesh_cache[key] = (P, center, V, alpha)
    return _mesh_cache[key]


def xf_matrix(t):
    m = t.to_matrix()
    return np.array([[m.x_plane.x, m.x_plane.y, m.x_plane.z], [m.y_plane.x, m.y_plane.y, m.y_plane.z],
                     [m.z_plane.x, m.z_plane.y, m.z_plane.z], [m.w_plane.x, m.w_plane.y, m.w_plane.z]])


def apply(M, P):
    return P @ M[:3] + M[3]


N_A, N_B = 400, 2000


def build_pack():
    """All foliage pieces of the Play world with their sample points."""
    w = game()[0]
    pieces = []; S = []; PI = []; AL = []; comps = []; boxes = []; b_actors = []
    for a in sorted(unreal.GameplayStatics.get_all_actors_of_class(w, unreal.InstancedFoliageActor), key=lambda x: x.get_name()):
        cell = a.get_name().replace('InstancedFoliageActor_25600_', '')
        for c in sorted(a.get_components_by_class(unreal.InstancedStaticMeshComponent), key=lambda x: x.get_editor_property('static_mesh').get_name()):
            sm = c.get_editor_property('static_mesh')
            short = sm.get_name().replace('SM_Fol_', '')
            P, cen, V, alpha = mesh_samples(sm, N_A)
            cd = c.get_cull_distances()
            ci = len(comps); comps.append(c)
            for i in range(c.get_instance_count()):
                M = xf_matrix(c.get_instance_transform(i, True))
                pieces.append({'id': '%s [%s] #%d' % (short, cell, i), 'group': 'A', 'kind': 'moss' if 'Moss' in short else 'leaf',
                               'mesh': short, 'origin': M[3].tolist(), 'center': apply(M, cen[None])[0].tolist(),
                               'cull': [int(cd[0]), int(cd[1])], 'comp': ci, 'n': N_A,
                               'normal': (M[1] / np.linalg.norm(M[1])).tolist()})
                S.append(apply(M, P)); PI.append(np.full(N_A, len(pieces) - 1)); AL.append(alpha)
    for a in sorted(unreal.GameplayStatics.get_all_actors_of_class(w, unreal.StaticMeshActor), key=lambda x: x.get_actor_label()):
        c = a.static_mesh_component
        sm = c.get_editor_property('static_mesh')
        if not sm or not sm.get_name().startswith('SM_Fol'):
            continue
        P, cen, V, alpha = mesh_samples(sm, N_B)
        M = xf_matrix(c.get_world_transform())
        ci = len(comps); comps.append(c); b_actors.append(a)
        VW = apply(M, V)
        boxes.append((VW.min(0), VW.max(0)))
        pieces.append({'id': a.get_actor_label(), 'group': 'B', 'kind': 'placed', 'mesh': sm.get_name().replace('SM_Fol_', ''),
                       'origin': M[3].tolist(), 'center': apply(M, cen[None])[0].tolist(), 'cull': [0, 0], 'comp': ci, 'n': N_B,
                       'normal': [0.0, 0.0, 1.0]})
        S.append(apply(M, P)); PI.append(np.full(N_B, len(pieces) - 1)); AL.append(alpha)
    S = np.concatenate(S); PI = np.concatenate(PI).astype(np.int64); AL = np.concatenate(AL)
    isA = np.array([p['group'] == 'A' for p in pieces])
    # painted samples that lie inside (or within 10 cm of) the box of a placed piece (kept for the piece list only)
    in_b = np.zeros(len(S), dtype=bool)
    for lo, hi in boxes:
        in_b |= np.all((S >= lo - 10.0) & (S <= hi + 10.0), axis=1)
    in_b &= isA[PI]
    solid = AL >= SOLID
    pack = {'pieces': pieces, 'S': S, 'PI': PI, 'comps': comps, 'isA': isA, 'in_b': in_b, 'solid': solid, 'clear': AL <= CLEAR,
            'b_actors': b_actors,
            'origin': np.array([p['origin'] for p in pieces]), 'normal': np.array([p['normal'] for p in pieces]),
            'center': np.array([p['center'] for p in pieces]), 'n': np.array([p['n'] for p in pieces]),
            'nsol': np.bincount(PI[solid], minlength=len(pieces))}
    for i, p in enumerate(pieces):
        p['inside_placed'] = bool(in_b[PI == i].mean() > 0.9)
        p['n_solid'] = int(pack['nsol'][i])
    st.pack = pack
    return pack


# -------------------------------------------------------------------------------------------------------- analysis
TOL_OCC, TOL_MATCH, TOL_VIS = 0.08, 0.08, 0.05      # metres
CODES = ['out', 'hidden', 'drawn', 'missing', 'partial', 'overlap', 'edge-on', 'label']
EDGE_ON = 0.12       # a flat card whose face is turned less than this (cosine) toward the camera covers almost no pixels


def trace_blocked(c, pts):
    """True for each point whose straight line from the camera is blocked by collision geometry before the point.
    Catches card parts that sit inside a wall or under rubble by less than the depth buffer can resolve."""
    w, pc, pawn, comp, cam = game()
    start = unreal.Vector(float(c[0]), float(c[1]), float(c[2]))
    out = np.zeros(len(pts), dtype=bool)
    full = np.linalg.norm(pts - np.asarray(c), axis=1)
    for j in range(len(pts)):
        p = pts[j]
        hit = unreal.SystemLibrary.line_trace_single(w, start, unreal.Vector(float(p[0]), float(p[1]), float(p[2])),
                                                     unreal.TraceTypeQuery.TRACE_TYPE_QUERY1, True, [pawn], unreal.DrawDebugTrace.NONE, True)
        if hit:
            t = hit.to_tuple()
            if t[0] and t[3] < full[j] - 1.0:
                out[j] = True
    return out


def facing(pack, c):
    """|cos| between each painted card's face normal and the direction to the camera (1 = face on). 1 for placed pieces."""
    v = np.asarray(c) - pack['origin']
    v /= np.linalg.norm(v, axis=1)[:, None]
    f = np.abs(np.sum(pack['normal'] * v, axis=1))
    f[~pack['isA']] = 1.0
    return f


def load_bufs(base):
    return (read_exr(base + '_SceneDepthWorldUnits.exr')['R'], read_exr(base + '_CustomDepthWorldUnits.exr')['R'],
            decode_stencil(read_exr(base + '_CustomStencil.exr')))


def analyse(pose, base, pack, keep_debug=False, trace=True, bufs=None, cover=False):
    sd, cd, (black, s2, s3, s4, other) = bufs if bufs is not None else load_bufs(base)
    unknown = label_mask(other)
    vis = cd <= sd + TOL_VIS
    idx = ndimage.distance_transform_edt(unknown, return_distances=False, return_indices=True)
    s3f = s3[idx[0], idx[1]] & (cd < 60000)
    frame = {'fol_px': int((s3f & vis).sum()), 'fol_px_raw': int((s3 & vis).sum()), 'fol_px_any': int(s3f.sum()),
             'label_px': int(unknown.sum()), 'char_px': int(s2.sum())}

    S = pack['S']; PI = pack['PI']; NP = len(pack['pieces'])
    c = np.array(pose['loc']); f = np.array(pose['f']); r = np.array(pose['r']); u = np.array(pose['u'])
    rel = S - c
    X = rel @ f; Y = rel @ r; Z = rel @ u
    Xs = np.where(X > 10, X, 1e9)
    H, W = sd.shape                                   # 1080 rows for a HighResShot, the window's own height for a plain Screenshot
    FPX = (H / 2.0) / math.tan(math.radians(VFOV) / 2.0)
    frame['height'] = int(H)
    px = W / 2 + FPX * Y / Xs; py = H / 2 - FPX * Z / Xs
    inf = (X > 10) & (px >= 0) & (px < W) & (py >= 0) & (py < H)
    ix = np.clip(px.astype(np.int64), 0, W - 1); iy = np.clip(py.astype(np.int64), 0, H - 1)
    d = np.linalg.norm(rel, axis=1) / 100.0      # the "WorldUnits" depth dumps hold the straight-line distance from the camera, in metres
    sds = sd[iy, ix]; cds = cd[iy, ix]
    occ = inf & (sds < d - TOL_OCC)
    cand = inf & ~occ
    cmatch = (np.abs(cds - d) <= TOL_MATCH) & (cds <= sds + TOL_VIS)
    unk = unknown[iy, ix]
    drawn_k = cand & ~unk & s3[iy, ix] & cmatch
    drawn_f = cand & unk & cmatch
    solid = pack['solid']; notclear = ~pack['clear']
    # solid samples that look "not drawn": drop those whose line of sight is blocked by collision geometry
    # (a card part inside a wall or under rubble by less than the depth buffer can resolve)
    undrawn = np.nonzero(cand & solid & ~(drawn_k | drawn_f))[0]
    n_traced = len(undrawn)
    if trace and n_traced:
        blk = trace_blocked(c, S[undrawn])
        cand[undrawn[blk]] = False

    # samples that another foliage piece could be covering (a foliage hit there does not prove this piece is drawn).
    # Footprints use the non-transparent samples, each spread over a 9 x 9 pixel patch.
    isA_s = pack['isA'][PI]
    shared = np.zeros(len(S), dtype=bool)
    kern = np.ones((9, 9), np.uint8)
    BIG = 1.0e6
    for sel_group in (isA_s, ~isA_s):
        sel = inf & sel_group & notclear
        imin = np.full((H, W), BIG, dtype=np.float32); imax = np.full((H, W), -1.0, dtype=np.float32)
        np.minimum.at(imin, (iy[sel], ix[sel]), PI[sel].astype(np.float32))
        np.maximum.at(imax, (iy[sel], ix[sel]), PI[sel].astype(np.float32))
        imin = cv2.erode(imin, kern, borderType=cv2.BORDER_CONSTANT, borderValue=BIG)
        imax = cv2.dilate(imax, kern, borderType=cv2.BORDER_CONSTANT, borderValue=-1.0)
        shared |= inf & sel_group & (imax[iy, ix] >= 0) & (imin[iy, ix] != imax[iy, ix])
    # painted sample against placed pieces: a placed piece has leaves near this pixel, within its own depth span
    selB = inf & ~isA_s & notclear
    bmin = np.full((H, W), BIG, dtype=np.float32); bmax = np.full((H, W), -BIG, dtype=np.float32)
    np.minimum.at(bmin, (iy[selB], ix[selB]), d[selB].astype(np.float32))
    np.maximum.at(bmax, (iy[selB], ix[selB]), d[selB].astype(np.float32))
    bmin = cv2.erode(bmin, kern, borderType=cv2.BORDER_CONSTANT, borderValue=BIG)
    bmax = cv2.dilate(bmax, kern, borderType=cv2.BORDER_CONSTANT, borderValue=-BIG)
    shared |= inf & isA_s & (bmax[iy, ix] > -BIG / 2) & (d >= bmin[iy, ix] - 0.15) & (d <= bmax[iy, ix] + 0.15)
    if cover:
        # Coverage pass (placed pieces hidden in Play): a painted sample is shared only when a non-transparent
        # sample of ANOTHER painted piece lies within 4.5 px on screen and 10 cm in distance.
        sel = np.nonzero(inf & notclear & isA_s)[0]
        q = np.nonzero(cand & solid & isA_s)[0]
        shared = ~isA_s.copy()                      # placed pieces are hidden: never judged in this pass
        if len(sel) and len(q):
            tree = cKDTree(np.stack([px[sel], py[sel], d[sel] * 45.0], axis=1))
            nb = tree.query_ball_point(np.stack([px[q], py[q], d[q] * 45.0], axis=1), r=4.5, p=np.inf)
            pin = PI[sel]
            for k, lst in enumerate(nb):
                if len(lst) and np.any(pin[lst] != PI[q[k]]):
                    shared[q[k]] = True

    def cnt(m):
        return np.bincount(PI[m], minlength=NP)
    # only solid samples are judged: a drawn piece shows nearly all of them, a culled piece none
    n_in = cnt(inf & solid); n_cand = cnt(cand & solid)
    n_ek = cnt(cand & solid & ~shared & ~unk); n_dek = cnt(drawn_k & solid & ~shared)
    n_ef = cnt(cand & solid & ~shared & unk); n_def = cnt(drawn_f & solid & ~shared)
    dist_o = np.linalg.norm(pack['origin'] - c, axis=1) / 100.0
    dist_c = np.linalg.norm(pack['center'] - c, axis=1) / 100.0
    status = np.zeros(NP, dtype=np.int64); ratio = np.full(NP, -1.0); basis = np.zeros(NP, dtype=np.int64)
    face = facing(pack, c)
    for i in range(NP):
        need = max(5, 0.05 * pack['nsol'][i])
        if n_in[i] < need:
            status[i] = 0; continue
        if n_cand[i] < need:
            status[i] = 1; continue
        need_j = max(8, 0.10 * pack['nsol'][i])
        if n_ek[i] >= need_j:
            ratio[i] = n_dek[i] / n_ek[i]; basis[i] = 1
        elif n_ek[i] + n_ef[i] >= need_j:
            # too much of the piece is under a stencil number label: depth alone cannot tell a card from the wall
            # a few cm behind it, so the piece is not judged in this frame
            status[i] = 7; basis[i] = 2
            continue
        else:
            status[i] = 5; basis[i] = 3      # every visible solid sample is shared with another foliage piece
            continue
        status[i] = 2 if ratio[i] >= 0.50 else (3 if ratio[i] <= 0.15 else 4)
        if status[i] in (3, 4) and face[i] < EDGE_ON:
            status[i] = 6
    frame['n_traced'] = int(n_traced)
    clear_c = cand & pack['clear'] & ~shared & ~unk
    frame['clear_hit_rate'] = round(float((s3[iy, ix] & cmatch)[clear_c].mean()), 4) if clear_c.any() else None
    out = {'frame': frame, 'status': status.tolist(), 'ratio': [round(float(x), 3) for x in ratio], 'basis': basis.tolist(),
           'dist_o': [round(float(x), 2) for x in dist_o], 'dist_c': [round(float(x), 2) for x in dist_c],
           'n_in': n_in.tolist(), 'n_cand': n_cand.tolist(), 'n_judged': (n_ek + n_ef).tolist(),
           'face': [round(float(x), 3) for x in face], 'refined': True}
    if keep_debug:
        m = drawn_k & ~shared
        out['debug'] = {'depth_err_cm_median': float(np.median((cds[m] - d[m]) * 100)) if m.any() else None,
                        'depth_err_cm_p5_p95': [float(np.percentile((cds[m] - d[m]) * 100, 5)), float(np.percentile((cds[m] - d[m]) * 100, 95))] if m.any() else None,
                        'n_drawn_samples': int(m.sum()), 's3_px': int(s3.sum()), 's4_px': int(s4.sum())}
    return out


# ---------------------------------------------------------------------------------------------------------- driver
def frames(n):
    for _ in range(n):
        yield


def drag(comp, delta, x0=-0.02):
    """One middle-mouse drag with the debug cursor: release, park the cursor, hold, move by delta, release."""
    comp.set_editor_property('bTurnHeld', False, NV)
    comp.set_editor_property('DebugCursorX', x0, NV)
    yield from frames(3)
    comp.set_editor_property('bTurnHeld', True, NV)
    yield from frames(3)
    comp.set_editor_property('DebugCursorX', x0 + delta, NV)
    yield from frames(3)
    comp.set_editor_property('bTurnHeld', False, NV)
    yield from frames(2)


def settled(comp):
    turn = comp.get_editor_property('Turn'); tt = comp.get_editor_property('TurnTarget')
    p = comp.get_editor_property('Position'); pt = comp.get_editor_property('PlaceTarget')
    l = comp.get_editor_property('Look'); lt = comp.get_editor_property('LookTarget')
    return abs(turn - tt) < 1e-5 and math.dist(v3(p), v3(pt)) < 0.1 and math.dist(v3(l), v3(lt)) < 0.1


def settle(comp, hold):
    good = 0
    for i in range(1500):
        yield
        good = good + 1 if settled(comp) else 0
        if good >= hold:
            return
    raise RuntimeError('camera did not settle')


def wait_files(base):
    paths = [base + '.png'] + [base + '_' + t + '.exr' for t in TARGETS]
    last = None; same = 0
    for i in range(1200):
        yield
        if all(os.path.exists(p) for p in paths):
            sizes = [os.path.getsize(p) for p in paths]
            if min(sizes) > 0 and sizes == last:
                same += 1
                if same >= 4:
                    return
            else:
                same = 0
            last = sizes
    raise RuntimeError('screenshot files did not appear: ' + base)


def cvar(name):
    return unreal.SystemLibrary.get_console_variable_string_value(name) if hasattr(unreal.SystemLibrary, 'get_console_variable_string_value') else str(unreal.SystemLibrary.get_console_variable_float_value(name))


GROUND_Z = {'street': 0.0, 'doorway': 0.0, 'inside': 1.0}   # floor height at each spot, as the soldier settled there


def place(pawn, comp, xy):
    # FIXED 13 Dec 2026, after the runs (not run since): the old version traced down from z = 300 to find the floor.
    # At the doorway that start point is inside the wall above the door, the trace returned 300, and the soldier was
    # put 3 m too high in every doorway run. Known spots now use GROUND_Z; other points trace from 150 and must not
    # start inside geometry. Check 'pawn' z in the result file after a run: it must be floor + 92.15.
    w = game()[0]
    known = [n for n, p in SPOTS.items() if abs(p[0] - xy[0]) < 1 and abs(p[1] - xy[1]) < 1]
    if known:
        gz = GROUND_Z[known[0]]
    else:
        hit = unreal.SystemLibrary.line_trace_single(w, unreal.Vector(xy[0], xy[1], 150), unreal.Vector(xy[0], xy[1], -500),
                                                     unreal.TraceTypeQuery.TRACE_TYPE_QUERY1, False, [pawn], unreal.DrawDebugTrace.NONE, True)
        t = hit.to_tuple() if hit else None
        if t is None or t[3] < 1.0:
            raise RuntimeError('no clear floor under %s: give the height in GROUND_Z' % (xy,))
        gz = t[4].z
    pawn.set_actor_location(unreal.Vector(xy[0], xy[1], gz + 92.15), False, True)
    comp.call_method('ResetTurn'); comp.call_method('Snap')
    return gz


def sweep(name, spots, n_steps=36, step_deg=10.0, hold=30, keep_jpg=True, notes=None, hide_b=False):
    """Generator: one tick per yield. Writes ROOT/name/result.json.
    hide_b hides the 10 placed pieces in this Play session only, so painted instances inside them can be read."""
    w, pc, pawn, comp, cam = game()
    pack = getattr(st, 'pack', None) or build_pack()
    for a in pack['b_actors']:
        a.set_actor_hidden_in_game(bool(hide_b))
    out_dir = ROOT + '/' + name
    os.makedirs(out_dir, exist_ok=True)
    vw = unreal.WidgetLayoutLibrary.get_viewport_size(w).x
    rad_per_px = comp.get_editor_property('Settings').get_editor_property('TurnRadPerPixel')
    delta = math.radians(step_deg) / (vw / 2.0 * rad_per_px)
    res = {'name': name, 'notes': notes, 'step_deg': step_deg, 'n_steps': n_steps, 'viewport_w': vw, 'cursor_delta': delta,
           'cvars': {k: cvar(k) for k in ('r.ViewDistanceScale', 'r.AllowOcclusionQueries', 'r.ForceLOD', 'foliage.ForceLOD')},
           'pieces': [{k: p[k] for k in ('id', 'group', 'kind', 'mesh', 'origin', 'cull', 'comp', 'inside_placed', 'n_solid')} for p in pack['pieces']],
           'steps': []}
    comp.set_editor_property('bDebugCursorOverride', True, NV)
    comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
    comp.set_editor_property('bAimHeld', False, NV); comp.set_editor_property('bTurnHeld', False, NV)
    for spot in spots:
        gz = place(pawn, comp, SPOTS[spot])
        yield from frames(60)
        comp.call_method('Snap')
        for k in range(n_steps):
            st.progress = '%s %s %d/%d' % (name, spot, k, n_steps)
            if k > 0:
                yield from drag(comp, delta)
            yield from settle(comp, hold)
            pose = cam_pose()
            rr = [bool(c.was_recently_rendered(0.15)) for c in pack['comps']]
            base = '%s/%s_%03d' % (out_dir, spot, k)
            for p in glob.glob(base + '*'):
                os.remove(p)
            t0 = time.time()
            cc('HighResShot %dx%d filename="%s.png"' % (W, H, base))
            yield from wait_files(base)
            pose2 = cam_pose()
            a = None
            for attempt in range(6):
                try:
                    a = analyse(pose, base, pack, keep_debug=(k % 9 == 0), cover=bool(hide_b))
                    break
                except Exception as e:
                    last_err = traceback.format_exc()
                    yield from frames(10)
            if a is None:
                raise RuntimeError('analyse failed: ' + last_err)
            a.update({'spot': spot, 'k': k, 'pose': pose, 'cam_moved_cm': math.dist(pose['loc'], pose2['loc']), 'rr': rr,
                      'ground_z': gz, 'shot_s': round(time.time() - t0, 2)})
            res['steps'].append(a)
            if keep_jpg:
                img = cv2.imread(base + '.png', cv2.IMREAD_UNCHANGED)
                cv2.imwrite(base + '.jpg', img[:, :, :3], [cv2.IMWRITE_JPEG_QUALITY, 90])
            for p in [base + '.png'] + [base + '_' + t + '.exr' for t in TARGETS]:
                if os.path.exists(p):
                    os.remove(p)
            yield
    for a in pack['b_actors']:
        a.set_actor_hidden_in_game(False)
    res['hide_b'] = bool(hide_b)
    with open(out_dir + '/result.json', 'w') as fh:
        json.dump(res, fh)
    st.last_result = res
    st.progress = name + ' done'


def single(name, spot, k, step_deg=10.0, hold=30, pre=(), post=()):
    """Generator: go to one step of the circle, take one shot and keep every file (ROOT/probe/name*)."""
    w, pc, pawn, comp, cam = game()
    pack = getattr(st, 'pack', None) or build_pack()
    for c in pre:
        cc(c)
    vw = unreal.WidgetLayoutLibrary.get_viewport_size(w).x
    delta = math.radians(step_deg) / (vw / 2.0 * comp.get_editor_property('Settings').get_editor_property('TurnRadPerPixel'))
    comp.set_editor_property('bDebugCursorOverride', True, NV)
    comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
    place(pawn, comp, SPOTS[spot])
    yield from frames(60)
    comp.call_method('Snap')
    for i in range(k):
        yield from drag(comp, delta)
    yield from settle(comp, hold)
    pose = cam_pose()
    base = '%s/probe/%s' % (ROOT, name)
    for p in glob.glob(base + '*'):
        os.remove(p)
    cc('HighResShot %dx%d filename="%s.png"' % (W, H, base))
    yield from wait_files(base)
    yield from frames(10)
    a = analyse(pose, base, pack, keep_debug=True)
    a['pose'] = pose
    st.single = a
    for c in post:
        cc(c)
    st.progress = name + ' done'


def quick_score(pose, sd, cd, s3, pack):
    """How many solid samples land on drawn foliage for this pose (used to find which tick a moving shot shows)."""
    S = pack['S'][pack['solid']]
    c = np.array(pose['loc']); f = np.array(pose['f']); r = np.array(pose['r']); u = np.array(pose['u'])
    rel = S - c
    X = rel @ f
    Xs = np.where(X > 10, X, 1e9)
    H, W = sd.shape
    FPX = (H / 2.0) / math.tan(math.radians(VFOV) / 2.0)
    px = W / 2 + FPX * (rel @ r) / Xs; py = H / 2 - FPX * (rel @ u) / Xs
    inf = (X > 10) & (px >= 0) & (px < W) & (py >= 0) & (py < H)
    ix = np.clip(px.astype(np.int64), 0, W - 1); iy = np.clip(py.astype(np.int64), 0, H - 1)
    d = np.linalg.norm(rel, axis=1) / 100.0
    return int((inf & s3[iy, ix] & (np.abs(cd[iy, ix] - d) <= TOL_MATCH)).sum())


def shots_dir():
    return unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_saved_dir()) + 'Screenshots/WindowsEditor'


def moving(name, spot, n=120, deg_total=360.0, gap=6, keep_jpg=True, notes=None, hide_b=False, pre_steps=0, keep_bufs=False):
    """Generator: one slow continuous turn; the camera never stops. Every `gap` ticks a plain Screenshot is taken
    of the frame being played (no freeze, no re-render), which also writes the three buffer dumps of that frame.
    The turn is one unbroken middle-mouse drag with the debug cursor, from -0.545 to +0.545 (inside the calm zone)."""
    w, pc, pawn, comp, cam = game()
    pack = getattr(st, 'pack', None) or build_pack()
    out_dir = ROOT + '/' + name
    os.makedirs(out_dir, exist_ok=True)
    for p in glob.glob('%s/%s_*' % (out_dir, spot)):
        os.remove(p)
    sdir = shots_dir()
    before = set(os.listdir(sdir)) if os.path.isdir(sdir) else set()
    vw = unreal.WidgetLayoutLibrary.get_viewport_size(w).x
    rad_per_unit = vw / 2.0 * comp.get_editor_property('Settings').get_editor_property('TurnRadPerPixel')
    ticks = n * gap
    per_tick = math.radians(deg_total) / ticks / rad_per_unit
    x = -per_tick * ticks / 2.0
    if abs(x) > 0.58:
        raise RuntimeError('drag would leave the calm zone')
    for a in pack['b_actors']:
        a.set_actor_hidden_in_game(bool(hide_b))
    comp.set_editor_property('bDebugCursorOverride', True, NV)
    comp.set_editor_property('DebugCursorY', 0.0, NV)
    comp.set_editor_property('bAimHeld', False, NV); comp.set_editor_property('bTurnHeld', False, NV)
    comp.set_editor_property('DebugCursorX', x, NV)
    gz = place(pawn, comp, SPOTS[spot])
    yield from frames(60)
    comp.call_method('Snap')
    for i in range(pre_steps):
        yield from drag(comp, math.radians(10.0) / rad_per_unit)
    if pre_steps:
        yield from settle(comp, 10)
        comp.set_editor_property('DebugCursorX', x, NV)
    yield from frames(30)
    comp.set_editor_property('bTurnHeld', True, NV)
    yield from frames(2)
    poses = []; req = []
    t_start = time.time()
    for t in range(ticks + 8):
        if t < ticks:
            x += per_tick
            comp.set_editor_property('DebugCursorX', x, NV)
        yield
        p = cam_pose()
        p['dt_ms'] = round(unreal.GameplayStatics.get_world_delta_seconds(w) * 1000.0, 1)
        poses.append(p)
        if t % gap == 0 and len(req) < n:
            cc('Screenshot')
            req.append(t)
        st.progress = '%s %s turning %d/%d' % (name, spot, len(req), n)
    comp.set_editor_property('bTurnHeld', False, NV)
    move_s = time.time() - t_start
    yield from frames(90)
    new = sorted(f for f in set(os.listdir(sdir)) - before)
    pngs = sorted(f for f in new if f.lower().endswith('.png'))
    res = {'name': name, 'notes': notes, 'spot': spot, 'n': n, 'gap': gap, 'deg_total': deg_total, 'move_s': round(move_s, 1),
           'ticks': ticks, 'requested': len(req), 'captured': len(pngs), 'hide_b': bool(hide_b),
           'dt_ms_median': float(np.median([p['dt_ms'] for p in poses])),
           'cvars': {k: cvar(k) for k in ('r.ViewDistanceScale', 'r.AllowOcclusionQueries', 'r.ForceLOD', 'foliage.ForceLOD')},
           'pieces': [{k: p[k] for k in ('id', 'group', 'kind', 'mesh', 'origin', 'cull', 'comp', 'inside_placed', 'n_solid')} for p in pack['pieces']],
           'steps': []}
    bases = []
    for j, f in enumerate(pngs):
        stem = f[:-4]
        base = '%s/%s_%03d' % (out_dir, spot, j)
        os.replace('%s/%s' % (sdir, f), base + '.png')
        for k in TARGETS:
            src = '%s/%s_%s.exr' % (sdir, stem, k)
            if os.path.exists(src):
                os.replace(src, '%s_%s.exr' % (base, k))
        bases.append(base)
    if len(pngs) != len(req):
        raise RuntimeError('requested %d screenshots, found %d' % (len(req), len(pngs)))
    # Which tick does a shot show? Normally the tick after the request. Each frame is checked: the pose must put
    # the foliage samples on the foliage in the buffers; if not, nearby ticks are tried, and a frame that matches
    # no logged pose is marked pose_ok = False and left out of the per-piece results.
    offs = []
    for j, base in enumerate(bases):
        t = req[j]
        bufs = load_bufs(base)
        sd, cdp, dec = bufs
        s3 = dec[2]
        vis_px = int((s3 & (cdp <= sd + TOL_VIS)).sum())
        sc = [(quick_score(poses[t + o], sd, cdp, s3, pack), -abs(o - 1), o) for o in (1, 0, 2, 3) if t + o < len(poses)]
        best = max(sc)
        if best[0] < 60 and vis_px > 3000:
            sc = [(quick_score(poses[t + o], sd, cdp, s3, pack), -abs(o - 1), o) for o in range(0, 16) if t + o < len(poses)]
            best = max(sc)
        pose_ok = not (best[0] < 60 and vis_px > 3000)
        off = best[2] if best[0] >= 60 else 1
        offs.append(off)
        pose = poses[min(t + off, len(poses) - 1)]
        a = analyse(pose, base, pack, keep_debug=(j % 10 == 0), bufs=bufs)
        img = cv2.imread(base + '.png', cv2.IMREAD_UNCHANGED)
        gray = cv2.cvtColor(img[:, :, :3], cv2.COLOR_BGR2GRAY)
        a['frame']['sharpness'] = round(float(cv2.Laplacian(gray, cv2.CV_64F).var()), 1)
        prev = poses[max(0, min(t + off, len(poses) - 1) - 1)]
        a.update({'spot': spot, 'k': j, 'pose': pose, 'tick': t, 'ground_z': gz, 'pose_ok': pose_ok, 'tick_offset': off,
                  'match_score': int(best[0]), 'deg_per_tick': round(pose['turn_deg'] - prev['turn_deg'], 3)})
        res['steps'].append(a)
        if keep_jpg:
            cv2.imwrite(base + '.jpg', img[:, :, :3], [cv2.IMWRITE_JPEG_QUALITY, 90])
        if not keep_bufs:
            for p in [base + '.png'] + [base + '_' + k + '.exr' for k in TARGETS]:
                if os.path.exists(p):
                    os.remove(p)
        st.progress = '%s %s analysing %d/%d' % (name, spot, j, n)
        yield
    for a in pack['b_actors']:
        a.set_actor_hidden_in_game(False)
    res['tick_offset_hist'] = np.bincount(offs).tolist() if offs else []
    res['pose_bad'] = [s['k'] for s in res['steps'] if not s['pose_ok']]
    with open('%s/result_%s.json' % (out_dir, spot), 'w') as fh:
        json.dump(res, fh)
    st.progress = '%s %s done' % (name, spot)


def chain(gens):
    for g in gens:
        yield from g
        yield from frames(30)
    st.progress = 'chain done'


def multi(runs):
    """runs: list of dicts {name, pre: [console commands], post: [console commands], spots, plus sweep keyword args}."""
    for r in runs:
        for c in r.get('pre', []):
            cc(c)
        yield from frames(60)
        try:
            yield from sweep(r['name'], r['spots'], **r.get('kw', {}))
        finally:
            for c in r.get('post', []):
                cc(c)
        yield from frames(30)
    st.progress = 'all runs done'


def _tick(dt):
    if getattr(st, 'gen', None) is None:
        return
    try:
        next(st.gen)
    except StopIteration:
        stop(); st.done = True
    except Exception:
        st.err = traceback.format_exc(); stop(); st.done = True


def start(gen):
    stop()
    st.gen = gen; st.done = False; st.err = None; st.progress = 'starting'; st.t0 = time.time()
    st.handle = unreal.register_slate_post_tick_callback(_tick)


def stop():
    if getattr(st, 'handle', None):
        unreal.unregister_slate_post_tick_callback(st.handle)
    st.handle = None; st.gen = None


def status():
    return {'progress': getattr(st, 'progress', None), 'done': getattr(st, 'done', None), 'err': getattr(st, 'err', None),
            'elapsed_s': round(time.time() - getattr(st, 't0', time.time()), 1)}


def setup_dump():
    cc('r.BufferVisualizationOverviewTargets ' + ','.join(TARGETS))
    cc('r.BufferVisualizationDumpFrames 1')
    cc('r.BufferVisualizationDumpFramesAsHDR 1')


def refine(name):
    """Applies the line-of-sight and edge-on rules to a run that was analysed before those rules existed.
    The scene is static, so the recorded camera pose is enough. Writes result_refined.json next to result.json."""
    pack = st.pack
    res = json.load(open('%s/%s/result.json' % (ROOT, name)))
    changed = {}
    for s in res['steps']:
        if s.get('refined'):
            continue
        c = np.array(s['pose']['loc']); f = np.array(s['pose']['f']); r = np.array(s['pose']['r']); u = np.array(s['pose']['u'])
        face = facing(pack, c)
        s['face'] = [round(float(x), 3) for x in face]
        for i, code in enumerate(s['status']):
            if code not in (3, 4):
                continue
            new = code
            if pack['isA'][i] and face[i] < EDGE_ON:
                new = 6
            else:
                S = pack['S'][pack['PI'] == i]
                rel = S - c
                X = rel @ f
                px = W / 2 + FPX * (rel @ r) / X; py = H / 2 - FPX * (rel @ u) / X
                inf = (X > 10) & (px >= 0) & (px < W) & (py >= 0) & (py < H)
                clear = int((~trace_blocked(c, S[inf])).sum())
                n = pack['n'][i]
                n_eff = min(s['n_cand'][i], clear)
                if n_eff < max(6, 0.05 * n):
                    new = 1
                else:
                    ratio2 = min(1.0, s['ratio'][i] * s['n_cand'][i] / n_eff)
                    new = 2 if ratio2 >= 0.10 else (3 if ratio2 <= 0.03 else 4)
                    s['ratio'][i] = round(ratio2, 3)
                    s['n_cand'][i] = n_eff
            if new != code:
                key = '%s->%s' % (CODES[code], CODES[new])
                changed[key] = changed.get(key, 0) + 1
                s['status'][i] = new
        s['refined'] = True
    with open('%s/%s/result_refined.json' % (ROOT, name), 'w') as fh:
        json.dump(res, fh)
    return changed


def load(name):
    p = '%s/%s/result_refined.json' % (ROOT, name)
    if not os.path.exists(p):
        p = '%s/%s/result.json' % (ROOT, name)
    return json.load(open(p))


# -------------------------------------------------------------------------------------------------------- reporting
def summarise(res, groups=('A', 'B')):
    """Per step: which pieces are inside the picture but not drawn."""
    P = res['pieces']
    rows = []
    for s in res['steps']:
        miss = [(P[i]['id'], s['dist_o'][i]) for i, c in enumerate(s['status']) if c == 3 and P[i]['group'] in groups]
        drawn = sum(1 for i, c in enumerate(s['status']) if c == 2 and P[i]['group'] in groups)
        rows.append({'spot': s['spot'], 'k': s['k'], 'turn': round(s['pose']['turn_deg'], 1), 'drawn': drawn, 'missing': miss,
                     'fol_px': s['frame']['fol_px']})
    return rows
