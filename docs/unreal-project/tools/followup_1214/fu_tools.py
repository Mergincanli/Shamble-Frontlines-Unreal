# Helpers for the follow-ups of 14 December 2026 (afternoon). Run inside the editor's Python during Play.
# trace_map: which actor each pixel of a capture shows, by tracing one ray per grid point from the camera pose
# (complex collision, Visibility channel), with the surface normal and, for surfaces that face the sun,
# whether the way to the sun is free.
import unreal, math, asyncio
import numpy as np

Q = unreal.TraceTypeQuery.TRACE_TYPE_QUERY1
NONE = unreal.DrawDebugTrace.NONE


def trace(gw, a, b, ignore):
    hit = unreal.SystemLibrary.line_trace_single(gw, unreal.Vector(*a), unreal.Vector(*b), Q, True, ignore, NONE, True)
    if hit is None:
        return None
    t = hit.to_tuple()
    if not t[0]:
        return None
    return t


async def trace_map(gw, pose, W, H, step, ignore, to_sun, only_prefix=None, length=12000.0):
    """pose: fp.cam_pose(). Grid points at pixel centres (i*step, j*step). Returns arrays at grid resolution."""
    loc = pose['loc']; f = pose['f']; r = pose['r']; u = pose['u']
    th = math.tan(math.radians(pose['fov']) / 2.0); tv = th * H / W
    nx, ny = W // step + 1, H // step + 1
    ids = np.full((ny, nx), -1, np.int32)
    nrm = np.zeros((ny, nx, 3), np.float32)
    pts = np.zeros((ny, nx, 3), np.float32)
    lit = np.zeros((ny, nx), np.int8)          # 1 faces the sun and sees it, 0 faces away or blocked, -1 not tested
    lit[:] = -1
    names, index = [], {}
    for j in range(ny):
        py = min(j * step, H - 1) + 0.5
        ndy = 1.0 - 2.0 * py / H
        for i in range(nx):
            px = min(i * step, W - 1) + 0.5
            ndx = 2.0 * px / W - 1.0
            dx = [f[k] + r[k] * ndx * th + u[k] * ndy * tv for k in range(3)]
            n = math.sqrt(dx[0] ** 2 + dx[1] ** 2 + dx[2] ** 2)
            end = [loc[k] + dx[k] / n * length for k in range(3)]
            t = trace(gw, loc, end, ignore)
            if t is None:
                continue
            a = t[9]
            lab = a.get_actor_label() if a else '?'
            if lab not in index:
                index[lab] = len(names); names.append(lab)
            ids[j, i] = index[lab]
            p = t[5]; nn = t[7]
            pts[j, i] = (p.x, p.y, p.z); nrm[j, i] = (nn.x, nn.y, nn.z)
            if only_prefix is None or any(lab.startswith(s) for s in only_prefix):
                ndl = nn.x * to_sun[0] + nn.y * to_sun[1] + nn.z * to_sun[2]
                if ndl <= 0.05:
                    lit[j, i] = 0
                else:
                    s0 = (p.x + nn.x * 2.0, p.y + nn.y * 2.0, p.z + nn.z * 2.0)
                    s1 = (s0[0] + to_sun[0] * 20000.0, s0[1] + to_sun[1] * 20000.0, s0[2] + to_sun[2] * 20000.0)
                    lit[j, i] = 0 if trace(gw, s0, s1, ignore) is not None else 1
        if j % 3 == 0:
            await asyncio.sleep(0)
    return {'ids': ids, 'nrm': nrm, 'pts': pts, 'lit': lit, 'names': names, 'step': step, 'W': W, 'H': H}


def project_box(pose, W, H, lo, hi):
    """Screen rectangle (x0, y0, x1, y1) in pixels of a world box."""
    loc = pose['loc']; f = pose['f']; r = pose['r']; u = pose['u']
    th = math.tan(math.radians(pose['fov']) / 2.0); tv = th * H / W
    xs, ys = [], []
    for cx in (lo[0], hi[0]):
        for cy in (lo[1], hi[1]):
            for cz in (lo[2], hi[2]):
                rel = (cx - loc[0], cy - loc[1], cz - loc[2])
                X = sum(rel[k] * f[k] for k in range(3)); Y = sum(rel[k] * r[k] for k in range(3)); Z = sum(rel[k] * u[k] for k in range(3))
                xs.append((Y / X / th + 1.0) * W / 2.0); ys.append((1.0 - Z / X / tv) * H / 2.0)
    return [min(xs), min(ys), max(xs), max(ys)]
