import unreal, json, os, time, asyncio, math, traceback, importlib.util

out = {'clock': time.strftime('%H:%M:%S'), 'shots': []}
proj = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())
d = proj + 'Saved/QuarterUpdate/'
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
A0 = (600.0, 3200.0); B0 = (4600.0, 6200.0)

def fwd(turn):
    psi = math.radians(-64.0 + turn)
    return math.cos(psi), math.sin(psi)

def behind(origin, centre, turn, L):
    f = fwd(turn)
    return origin[0] + centre[0] + f[0] * L, origin[1] + centre[1] + f[1] * L

# name, turn, soldier xy, 'ground' or 'deck', note
PLAN = [
    ('houseA_turn000_street', 0.0, (A0[0] + 500.0, A0[1] + 200.0), 'ground'),
    ('houseA_turn090_roof', 90.0, behind(A0, (640.0, -240.0), 90.0, 700.0), 'ground'),
    ('houseA_turn180_deck', 180.0, (A0[0] + 640.0, A0[1] - 240.0), 'deck'),
    ('houseA_turn270_street', -90.0, (A0[0] + 1480.0, A0[1] - 240.0), 'ground'),
    ('houseB_turn000_corner', 0.0, (B0[0] - 57.0, B0[1] + 57.0), 'ground'),
    ('houseB_turn090_roof', 90.0, behind(B0, (640.0, -440.0), 90.0, 1300.0), 'ground'),
    ('houseB_turn180_deck', 180.0, (B0[0] + 640.0, B0[1] - 440.0), 'deck'),
    ('houseB_turn270_street', -90.0, (B0[0] + 1430.0, B0[1] + 150.0), 'ground'),
    ('shelf_roofs_turn000', 0.0, (-300.0, -5150.0), 'ground'),
]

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
    await asyncio.sleep(1.0)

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

    def turn_now():
        return fp.cam_pose()['turn_deg']

    def diff(a, b):
        return abs((a - b + 180.0) % 360.0 - 180.0)

    for name, turn, xy, mode in PLAN:
        rec = {'name': name}
        z = 92.15
        if mode == 'deck':
            hit = unreal.SystemLibrary.line_trace_single(gw, unreal.Vector(xy[0], xy[1], 2500.0), unreal.Vector(xy[0], xy[1], -100.0), unreal.TraceTypeQuery.TRACE_TYPE_QUERY1, False, [pawn], unreal.DrawDebugTrace.NONE, True)
            t = hit.to_tuple() if hit else None
            rec['deck_hit'] = [round(t[5].z, 1), t[9].get_actor_label() if t[9] else None] if t and t[0] else None
            z = (t[5].z if t and t[0] else 0.0) + 92.15
        pawn.set_actor_location(unreal.Vector(xy[0], xy[1], z), False, True)
        comp.call_method('ResetTurn'); comp.call_method('Snap')
        comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
        await asyncio.sleep(0.8); await settle()
        tries = 0
        while diff(turn_now(), turn) > 0.5 and tries < 4:
            await drag(((turn - turn_now() + 180.0) % 360.0) - 180.0 if abs(turn - turn_now()) != 180.0 else 180.0, 0.15 + 0.1 * tries)
            tries += 1
        comp.call_method('Snap')
        await asyncio.sleep(0.5); await settle()
        pose = fp.cam_pose()
        rec.update({'turn': round(pose['turn_deg'], 2), 'tries': tries, 'pawn': [round(v, 1) for v in pose['pawn']], 'cam': [round(v) for v in pose['loc']], 'yaw': round(pose['rot'][1], 1)})
        if diff(pose['turn_deg'], turn) > 0.5:
            rec['skipped'] = 'turn not reached'
            out['shots'].append(rec)
            continue
        f = d + name + '.png'
        if os.path.exists(f):
            os.remove(f)
        fp.cc('HighResShot 3840x2160 filename="%s"' % f)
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
        await asyncio.sleep(0.5)
        out['shots'].append(rec)
except Exception:
    out['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            out['stop_error'] = traceback.format_exc()[-300:]
out['clock_end'] = time.strftime('%H:%M:%S')
json.dump(out, open(d + 'play_captures.json', 'w'), indent=1)
RESULT = json.dumps(out)
