# Roof paint proof, 14 December 2026. In Play only: every material slot that holds M_Kit_QuarterRoof is set to the
# version under test (current = M_Kit_QuarterRoof itself, A and B = MI_Kit_QuarterRoof_ProofA/B), then one HighResShot
# 3840x2160 per version, from the spots and turns of docs/level_design_01/quarter_houseB_turn090_roof.jpg and
# quarter_shelf_roofs_turn000.jpg (docs/tools/quarter/play_captures.py, PLAN). The pose is checked against last night's
# result file before any capture. After the three captures of a spot: a ray map of the same pose that records, per
# grid point, the actor, the material slot's material, the surface direction and whether the sun is visible.
import unreal, json, os, time, asyncio, math, traceback, importlib.util
import numpy as np

out = {'clock': time.strftime('%H:%M:%S'), 'shots': []}
proj = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())
d = proj + 'Saved/RoofProof_1214/'
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
W, H, STEP = 3840, 2160, 8
ROOF = '/Game/Shamble/Level-Kit/Structures/Townhouse/Materials/M_Kit_QuarterRoof.M_Kit_QuarterRoof'
VERS = {'current': ROOF,
        'A': '/Game/Shamble/Proofs/Roof/MI_Kit_QuarterRoof_ProofA.MI_Kit_QuarterRoof_ProofA',
        'B': '/Game/Shamble/Proofs/Roof/MI_Kit_QuarterRoof_ProofB.MI_Kit_QuarterRoof_ProofB'}
B0 = (4600.0, 6200.0)


def fwd(turn):
    psi = math.radians(-64.0 + turn)
    return math.cos(psi), math.sin(psi)


def behind(origin, centre, turn, L):
    f = fwd(turn)
    return origin[0] + centre[0] + f[0] * L, origin[1] + centre[1] + f[1] * L


# name, turn, soldier xy, last night's camera and yaw (docs/tools/quarter/play_captures.json)
SPOTS = [('houseB_turn090_roof', 90.0, behind(B0, (640.0, -440.0), 90.0, 1300.0), [3290, 4809, 2452], 26.0),
         ('shelf_roofs_turn000', 0.0, (-300.0, -5150.0), [-1821, -2031, 2452], -64.0)]
ps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
win0 = (ps.get_editor_property('new_window_width'), ps.get_editor_property('new_window_height'))

started = False
try:
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    spec = importlib.util.spec_from_file_location('fp_tools', proj + 'docs/tools/fp_tools.py')
    fp = importlib.util.module_from_spec(spec); spec.loader.exec_module(fp)
    gw, pc, pawn, comp, cam = fp.game()
    comp.set_editor_property('bDebugCursorOverride', True, NV)
    comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
    comp.set_editor_property('bTurnHeld', False, NV); comp.set_editor_property('bAimHeld', False, NV)
    vs = unreal.WidgetLayoutLibrary.get_viewport_size(gw)
    rad_per_px = comp.get_editor_property('Settings').get_editor_property('TurnRadPerPixel')
    out['viewport'] = [vs.x, vs.y]
    await asyncio.sleep(1.0)
    mats = {k: unreal.load_object(None, v) for k, v in VERS.items()}
    slots = []
    for a in unreal.GameplayStatics.get_all_actors_of_class(gw, unreal.Actor):
        for c in a.get_components_by_class(unreal.StaticMeshComponent):
            for i in range(c.get_num_materials()):
                m = c.get_material(i)
                if m and m.get_path_name() == ROOF:
                    slots.append((c, i))
    out['roof_slots_in_play'] = len(slots)

    def set_version(v):
        for c, i in slots:
            c.set_material(i, mats[v])
        return sum(1 for c, i in slots if c.get_material(i) == mats[v])

    sun = unreal.GameplayStatics.get_all_actors_of_class(gw, unreal.DirectionalLight)[0]
    fw = sun.get_actor_forward_vector(); to_sun = (-fw.x, -fw.y, -fw.z)
    weapon = pawn.get_editor_property('Weapon')
    ignore = [pawn] + ([weapon] if weapon else [])

    async def settle(maxs=8.0):
        t0 = time.time()
        while time.time() - t0 < maxs and not fp.settled(comp):
            await asyncio.sleep(0.05)
        await asyncio.sleep(0.3)

    async def drag(deg, pause):
        delta = math.radians(deg) / (vs.x / 2.0 * rad_per_px)
        x0 = -delta / 2.0
        comp.set_editor_property('bTurnHeld', False, NV); comp.set_editor_property('DebugCursorX', x0, NV)
        await asyncio.sleep(pause)
        comp.set_editor_property('bTurnHeld', True, NV)
        await asyncio.sleep(pause)
        comp.set_editor_property('DebugCursorX', x0 + delta, NV)
        await asyncio.sleep(pause)
        comp.set_editor_property('bTurnHeld', False, NV)
        await asyncio.sleep(pause)
        comp.set_editor_property('DebugCursorX', 0.0, NV)
        await settle()

    def diff(a, b):
        return abs((a - b + 180.0) % 360.0 - 180.0)

    async def trace_map(pose):
        loc = pose['loc']; f = pose['f']; r = pose['r']; u = pose['u']
        th = math.tan(math.radians(pose['fov']) / 2.0); tv = th * H / W
        nx, ny = W // STEP + 1, H // STEP + 1
        ids = np.full((ny, nx), -1, np.int32); roof = np.zeros((ny, nx), np.int8)
        nrm = np.zeros((ny, nx, 3), np.float32); pts = np.zeros((ny, nx, 3), np.float32)
        lit = np.full((ny, nx), -1, np.int8)
        names, index = [], {}
        Q = unreal.TraceTypeQuery.TRACE_TYPE_QUERY1; NONE = unreal.DrawDebugTrace.NONE
        for j in range(ny):
            py = min(j * STEP, H - 1) + 0.5; ndy = 1.0 - 2.0 * py / H
            for i in range(nx):
                px = min(i * STEP, W - 1) + 0.5; ndx = 2.0 * px / W - 1.0
                dx = [f[k] + r[k] * ndx * th + u[k] * ndy * tv for k in range(3)]
                n = math.sqrt(sum(v * v for v in dx))
                end = unreal.Vector(*[loc[k] + dx[k] / n * 15000.0 for k in range(3)])
                hit = unreal.SystemLibrary.line_trace_single(gw, unreal.Vector(*loc), end, Q, True, ignore, NONE, True)
                if hit is None:
                    continue
                t = hit.to_tuple()
                if not t[0]:
                    continue
                a = t[9]; c = t[10]
                lab = a.get_actor_label() if a else '?'
                if lab not in index:
                    index[lab] = len(names); names.append(lab)
                ids[j, i] = index[lab]
                p = t[5]; nn = t[7]
                pts[j, i] = (p.x, p.y, p.z); nrm[j, i] = (nn.x, nn.y, nn.z)
                if c is not None:
                    try:
                        m, sec = c.get_material_from_collision_face_index(hit.get_editor_property('face_index'))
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
                        h2 = unreal.SystemLibrary.line_trace_single(gw, s0, s1, Q, True, ignore, NONE, True)
                        lit[j, i] = 0 if (h2 is not None and h2.to_tuple()[0]) else 1
            if j % 3 == 0:
                await asyncio.sleep(0)
        return {'ids': ids, 'roof': roof, 'nrm': nrm, 'pts': pts, 'lit': lit, 'names': names}

    warmed = False
    for name, turn, xy, cam_old, yaw_old in SPOTS:
        pawn.set_actor_location(unreal.Vector(xy[0], xy[1], 92.15), False, True)
        comp.call_method('ResetTurn'); comp.call_method('Snap')
        comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
        await asyncio.sleep(0.8); await settle()
        tries = 0
        while diff(fp.cam_pose()['turn_deg'], turn) > 0.5 and tries < 4:
            now = fp.cam_pose()['turn_deg']
            await drag(((turn - now + 180.0) % 360.0) - 180.0 if abs(turn - now) != 180.0 else 180.0, 0.15 + 0.1 * tries)
            tries += 1
        comp.call_method('Snap')
        await asyncio.sleep(0.5); await settle()
        tw = time.time()
        while time.time() - tw < 12.0 and max(abs(fp.cam_pose()['loc'][k] - cam_old[k]) for k in range(3)) > 1.5:
            await asyncio.sleep(0.25)
        await asyncio.sleep(0.5); await settle()
        pose = fp.cam_pose()
        base = {'spot': name, 'turn': round(pose['turn_deg'], 2), 'tries': tries, 'pawn': [round(v, 1) for v in pose['pawn']],
                'cam': [round(v, 2) for v in pose['loc']], 'rot': [round(v, 3) for v in pose['rot']]}
        dcam = max(abs(pose['loc'][k] - cam_old[k]) for k in range(3))
        base['cam_vs_last_night_cm'] = round(dcam, 2)
        if dcam > 1.5 or diff(pose['rot'][1], yaw_old) > 0.1 or diff(pose['turn_deg'], turn) > 0.5:
            base['skipped'] = 'pose differs from last night'
            out['shots'].append(base)
            continue
        if not warmed:
            for v in ('A', 'B'):
                base['warm_' + v] = set_version(v)
                await asyncio.sleep(3.0)
            warmed = True
        for v in ('current', 'A', 'B'):
            rec = dict(base); rec['version'] = v
            rec['slots_set'] = set_version(v)
            await asyncio.sleep(3.0)
            p0 = fp.cam_pose()
            if max(abs(p0['loc'][k] - pose['loc'][k]) for k in range(3)) > 0.5:
                rec['skipped'] = 'camera moved'
                out['shots'].append(rec)
                continue
            f = d + name + '_' + v + '.png'
            if os.path.exists(f):
                os.remove(f)
            fp.cc('HighResShot %dx%d filename="%s"' % (W, H, f))
            t0 = time.time(); last = -1; same = 0
            while time.time() - t0 < 30:
                await asyncio.sleep(0.25)
                if os.path.exists(f):
                    s = os.path.getsize(f)
                    same = same + 1 if (s == last and s > 0) else 0
                    last = s
                    if same >= 3:
                        break
            rec['file_bytes'] = last
            out['shots'].append(rec)
            await asyncio.sleep(0.5)
        set_version('current')
        await asyncio.sleep(0.5)
        m = await trace_map(pose)
        np.savez_compressed(d + name + '_map.npz', ids=m['ids'], roof=m['roof'], nrm=m['nrm'], pts=m['pts'], lit=m['lit'])
        json.dump({'names': m['names'], 'step': STEP, 'W': W, 'H': H, 'pose': pose, 'to_sun': to_sun, 'pawn': base['pawn']}, open(d + name + '_map.json', 'w'), indent=0)
        out['map_' + name] = {'roof_points': int((m['roof'] == 1).sum()), 'roof_lit': int((m['lit'] == 1).sum()), 'roof_unknown': int((m['roof'] == -1).sum())}
except Exception:
    out['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            out['stop_error'] = traceback.format_exc()[-300:]
    await asyncio.sleep(0.5)
    win1 = (ps.get_editor_property('new_window_width'), ps.get_editor_property('new_window_height'))
    out['play_window_after'] = win1
    if win1 != win0:
        ps.set_editor_property('new_window_width', win0[0]); ps.set_editor_property('new_window_height', win0[1])
out['clock_end'] = time.strftime('%H:%M:%S')
json.dump(out, open(d + 'play_roof.json', 'w'), indent=1)
RESULT = json.dumps(out)
