# Ray map of a saved capture pose, traced in the EDITOR world (same static geometry as Play; no soldier in it).
# Per grid point (every STEP pixels of a 3840x2160 capture): actor, whether the hit triangle's material is
# M_Kit_QuarterRoof (via the collision face index, hit tuple item 15), surface direction, hit point, and for roof
# material whether the surface faces the sun and the way to the sun is free.
import unreal, math, json, asyncio
import numpy as np

ROOF = '/Game/Shamble/Level-Kit/Structures/Townhouse/Materials/M_Kit_QuarterRoof.M_Kit_QuarterRoof'
Q = unreal.TraceTypeQuery.TRACE_TYPE_QUERY1
NONE = unreal.DrawDebugTrace.NONE


def _hit(w, a, b):
    h = unreal.SystemLibrary.line_trace_single(w, a, b, Q, True, [], NONE, True)
    if h is None:
        return None
    t = h.to_tuple()
    return t if t[0] else None


async def roof_map(d, name):
    meta = json.load(open(d + name + '_map.json'))
    pose = meta['pose']; W, H, STEP = meta['W'], meta['H'], meta['step']; to_sun = meta['to_sun']
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_editor_world()
    loc = pose['loc']; f = pose['f']; r = pose['r']; u = pose['u']
    th = math.tan(math.radians(pose['fov']) / 2.0); tv = th * H / W
    nx, ny = W // STEP + 1, H // STEP + 1
    ids = np.full((ny, nx), -1, np.int32); roof = np.zeros((ny, nx), np.int8)
    nrm = np.zeros((ny, nx, 3), np.float32); pts = np.zeros((ny, nx, 3), np.float32)
    lit = np.full((ny, nx), -1, np.int8)
    names, index = [], {}
    L0 = unreal.Vector(*loc)
    for j in range(ny):
        py = min(j * STEP, H - 1) + 0.5; ndy = 1.0 - 2.0 * py / H
        for i in range(nx):
            px = min(i * STEP, W - 1) + 0.5; ndx = 2.0 * px / W - 1.0
            dx = [f[k] + r[k] * ndx * th + u[k] * ndy * tv for k in range(3)]
            n = math.sqrt(sum(v * v for v in dx))
            t = _hit(w, L0, unreal.Vector(*[loc[k] + dx[k] / n * 15000.0 for k in range(3)]))
            if t is None:
                continue
            a = t[9]; c = t[10]
            lab = a.get_actor_label() if a else '?'
            if lab not in index:
                index[lab] = len(names); names.append(lab)
            ids[j, i] = index[lab]
            p = t[5]; nn = t[7]
            pts[j, i] = (p.x, p.y, p.z); nrm[j, i] = (nn.x, nn.y, nn.z)
            try:
                m, sec = c.get_material_from_collision_face_index(t[15])
                roof[j, i] = 1 if (m is not None and m.get_path_name() == ROOF) else 0
            except Exception:
                roof[j, i] = -1
            if roof[j, i] == 1:
                ndl = nn.x * to_sun[0] + nn.y * to_sun[1] + nn.z * to_sun[2]
                if ndl <= 0.05:
                    lit[j, i] = 0
                else:
                    s0 = unreal.Vector(p.x + nn.x * 2.0, p.y + nn.y * 2.0, p.z + nn.z * 2.0)
                    s1 = unreal.Vector(s0.x + to_sun[0] * 20000.0, s0.y + to_sun[1] * 20000.0, s0.z + to_sun[2] * 20000.0)
                    lit[j, i] = 0 if _hit(w, s0, s1) is not None else 1
        if j % 3 == 0:
            await asyncio.sleep(0)
    np.savez_compressed(d + name + '_map.npz', ids=ids, roof=roof, nrm=nrm, pts=pts, lit=lit)
    meta['names'] = names
    meta['traced_in'] = 'editor world'
    json.dump(meta, open(d + name + '_map.json', 'w'), indent=0)
    return {'roof_points': int((roof == 1).sum()), 'roof_lit': int((lit == 1).sum()), 'roof_shaded': int((lit == 0).sum()), 'unknown': int((roof == -1).sum()), 'actors': len(names)}
