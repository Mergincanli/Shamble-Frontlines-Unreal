# Driver for trying Carry Stance values in Play. Used from the editor's Python tool:
#   mod = load('carry_run.py'); out = await mod.run(call_tool, [dict(label='a', butt_z=85), ...])
import unreal, json, os, time, math, traceback, importlib.util, asyncio
import numpy as np
import cv2

PROJ = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())
D = PROJ + 'Saved/WeaponBuild/'
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
ML = unreal.MathLibrary


def _load(path, name):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    return m


def v(x):
    return [round(c, 1) for c in x.to_tuple()]


async def run(call_tool, variants, sheet='carry_try.jpg', res='5760x3240', face=(-79.0, 162.0, 0.0), walk_key=None, cols=3, half=(300, 380)):
    fp = _load(PROJ + 'docs/tools/fp_tools.py', 'fp_tools_docs')
    cs = _load(D + 'carry_solve.py', 'carry_solve')
    out = {'variants': []}
    tiles = []

    async def key(name, dur):
        return await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': name}, 'value': {'x': 1.0, 'y': 0.0, 'z': 0.0}}], 'durationSeconds': dur})

    async def shot(name):
        p = D + name + '.png'
        if os.path.exists(p):
            os.remove(p)
        fp.cc('HighResShot %s filename="%s"' % (res, p))
        last = -1; same = 0; t0 = time.time()
        while time.time() - t0 < 40:
            await asyncio.sleep(0.3)
            if os.path.exists(p):
                s = os.path.getsize(p)
                same = same + 1 if (s > 0 and s == last) else 0
                last = s
                if same >= 3:
                    return p
        raise RuntimeError('no screenshot ' + name)
    try:
        await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
        w, pc, pawn, comp, cam = fp.game()
        for nm, val in (('bDebugCursorOverride', True), ('DebugCursorX', 0.0), ('DebugCursorY', 0.0), ('bTurnHeld', False)):
            comp.set_editor_property(nm, val, NV)
        await asyncio.sleep(1.5)
        anim = pawn.mesh.get_anim_instance()
        weapon = pawn.get_editor_property('Weapon')
        vp = unreal.WidgetLayoutLibrary.get_viewport_size(w)

        def project(P):
            p = fp.cam_pose(); q = np.array(P, dtype=float) - np.array(p['loc'])
            X = q @ np.array(p['f']); Y = q @ np.array(p['r']); Z = q @ np.array(p['u'])
            t = math.tan(math.radians(p['fov'] / 2))
            return (Y / X) / t, (Z / X) / t * (vp.x / vp.y)

        async def aim_at(P, rounds=6):
            for i in range(rounds):
                x, y = project(P)
                comp.set_editor_property('DebugCursorX', float(x), NV); comp.set_editor_property('DebugCursorY', float(y), NV)
                await asyncio.sleep(0.4)
        await aim_at(face)
        # the rifle's place in the right hand (fixed), and the left hand's place on the rifle in the aiming pose
        hold = asyncio.ensure_future(key('RightMouseButton', 1.6))
        await asyncio.sleep(1.1)
        m_ads = cs.measure(pawn, weapon)
        k = ML.compose_transforms(m_ads['rifle'], ML.invert_transform(m_ads['hand_r']))
        l_ads = ML.compose_transforms(m_ads['hand_l'], ML.invert_transform(m_ads['rifle']))
        await hold
        await asyncio.sleep(0.8)
        m = cs.measure(pawn, weapon)
        r, f, up = cs.frame(m)
        out['frame'] = {'right': v(r), 'fwd': v(f), 'spine': v(m['spine'].translation), 'sh_r': v(m['sh_r']), 'sh_l': v(m['sh_l']), 'left_hand_on_rifle_ads': v(l_ads.translation)}

        def crop(name):
            a = cv2.imread(D + name + '.png')
            l = pawn.get_actor_location()
            x, y = project((l.x, l.y, l.z + 15))
            H, W = a.shape[:2]
            px = int((x + 1) / 2 * W); py = int((1 - y) / 2 * H)
            return a[max(0, py - half[1]):py + half[1], max(0, px - half[0]):px + half[0]]
        for var in variants:
            var = dict(var)
            label = var.pop('label', '')
            l_use = l_ads
            lh = var.pop('left_hand_at', None)
            if lh is not None:
                l_use = unreal.Transform(location=unreal.Vector(*lh), rotation=l_ads.rotation.rotator(), scale=unreal.Vector(1, 1, 1))
            vals, tg = cs.solve(m, k, l_use, **var)
            for n, val in vals.items():
                anim.set_editor_property(n, val)
            await asyncio.sleep(0.7)
            now = cs.measure(pawn, weapon)
            rec = {'label': label, 'target_butt': v(tg['butt']), 'target_muzzle': v(tg['muzzle']),
                   'hand_r_miss_cm': round((now['hand_r'].translation - tg['hand_r']).length(), 1), 'hand_l_miss_cm': round((now['hand_l'].translation - tg['hand_l']).length(), 1),
                   'muzzle_now': v(ML.transform_location(now['rifle'], unreal.Vector(86.4, 0, 8.4))), 'butt_now': v(ML.transform_location(now['rifle'], unreal.Vector(-25.8, 0, -2)))}
            rec['values'] = {n: v(val) if isinstance(val, unreal.Vector) else [round(val.roll, 1), round(val.pitch, 1), round(val.yaw, 1)] for n, val in vals.items()}
            out['variants'].append(rec)
            if walk_key:
                asyncio.ensure_future(key(walk_key, 1.2))
                await asyncio.sleep(0.7)
            await shot('carry_tmp')
            t = crop('carry_tmp').copy()
            cv2.rectangle(t, (0, 0), (t.shape[1], 44), (255, 255, 255), -1)
            cv2.putText(t, label, (10, 32), cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0, 0, 0), 2, cv2.LINE_AA)
            tiles.append(t)
            if walk_key:
                await asyncio.sleep(1.0)
    except Exception:
        out['err'] = traceback.format_exc()[-1800:]
    try:
        await call_tool('EditorToolset.EditorAppToolset.StopPIE')
    except Exception as e:
        out['stop_err'] = str(e)[:200]
    if tiles:
        hh = min(t.shape[0] for t in tiles); ww = min(t.shape[1] for t in tiles)
        tiles = [t[:hh, :ww] for t in tiles]
        while len(tiles) % cols:
            tiles.append(np.full_like(tiles[0], 255))
        sheet_img = np.vstack([np.hstack(tiles[i:i + cols]) for i in range(0, len(tiles), cols)])
        cv2.imwrite(D + sheet, sheet_img, [cv2.IMWRITE_JPEG_QUALITY, 88])
        out['sheet'] = list(sheet_img.shape)
        if os.path.exists(D + 'carry_tmp.png'):
            os.remove(D + 'carry_tmp.png')
    return out
