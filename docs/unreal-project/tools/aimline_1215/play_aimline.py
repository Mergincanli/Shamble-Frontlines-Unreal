# Aim line in Play, default camera: dummy in the open, floor beside a dummy, a wall, pressed against a wall, while the rifle comes up,
# and from the Hornet. Three captures (dummy, wall, Hornet).
import unreal, json, os, math, time, traceback, datetime, importlib.util
OUT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/AimLine_1215/'
proj = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())
V = unreal.Vector
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
res = {'start': datetime.datetime.now().strftime('%H:%M:%S'), 'captures': [], 'tests': {}}
started = False

def r1(v): return [round(x, 1) for x in v.to_tuple()]

try:
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    spec = importlib.util.spec_from_file_location('fp_tools', proj + 'docs/tools/fp_tools.py')
    fp = importlib.util.module_from_spec(spec); spec.loader.exec_module(fp)
    gw, pc, pawn, comp, cam = fp.game()
    comp.set_editor_property('bDebugCursorOverride', True, NV)
    comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
    vs = unreal.WidgetLayoutLibrary.get_viewport_size(gw)
    weapon = pawn.get_editor_property('Weapon')
    line = pawn.get_editor_property('AimLine')
    res['aimline_spawned'] = line is not None
    lc = [c for c in line.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'Line'][0]
    dc = [c for c in line.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'Dot'][0]
    rmesh = [c for c in weapon.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'Mesh'][0]
    acts = unreal.GameplayStatics.get_all_actors_of_class(gw, unreal.Actor)
    by = {a.get_actor_label(): a for a in acts}

    async def settle(maxs=5.0):
        t0 = time.time()
        while time.time() - t0 < maxs and not fp.settled(comp):
            await asyncio.sleep(0.05)
        await asyncio.sleep(0.3)

    def project(P):
        pose = fp.cam_pose()
        rel = [P[i] - pose['loc'][i] for i in range(3)]
        X = sum(rel[i] * pose['f'][i] for i in range(3)); Y = sum(rel[i] * pose['r'][i] for i in range(3)); Z = sum(rel[i] * pose['u'][i] for i in range(3))
        th = math.tan(math.radians(pose['fov']) / 2.0); tv = th * vs.y / vs.x
        return (Y / X) / th, (Z / X) / tv

    def line_state(muzzle_loc):
        l = lc.get_world_location(); f = lc.get_forward_vector(); s = lc.get_world_scale()
        half = s.x * 50.0
        a = l - f * half; b = l + f * half
        st = {'line_visible': lc.is_visible(), 'dot_visible': dc.is_visible(), 'start': r1(a), 'end': r1(b), 'len_cm': round(2 * half, 1),
              'width_cm': round(s.y * 100, 2), 'hit': bool(line.get_editor_property('bLineHit')), 'line_end': r1(line.get_editor_property('LineEnd'))}
        if muzzle_loc is not None:
            st['start_off_muzzle_cm'] = round((a - muzzle_loc).length(), 2)
        if st['hit']:
            e = line.get_editor_property('LineEnd'); d = (b - a); d = d * (1.0 / max(d.length(), 1e-3))
            h = unreal.SystemLibrary.line_trace_single(gw, a, e + d * 5.0, unreal.TraceTypeQuery.TRACE_TYPE_QUERY1, False, [pawn, weapon], unreal.DrawDebugTrace.NONE, True)
            st['hit_actor'] = h.to_tuple()[9].get_actor_label() if h and h.to_tuple()[9] else None
        return st

    async def aim_at(P, rounds=7):
        for i in range(rounds):
            cx, cy = project(P)
            comp.set_editor_property('DebugCursorX', cx, NV); comp.set_editor_property('DebugCursorY', cy, NV)
            await asyncio.sleep(0.42)

    async def shot(name):
        p = OUT + name + '.png'
        if os.path.exists(p): os.remove(p)
        unreal.SystemLibrary.execute_console_command(gw, 'HighResShot 1920x1080 filename="%s"' % p)
        last = -1
        for _ in range(150):
            await asyncio.sleep(0.1)
            if os.path.exists(p):
                s = os.path.getsize(p)
                if s == last and s > 0: break
                last = s
        res['captures'].append((name, os.path.exists(p)))

    def hold(seconds):
        return asyncio.ensure_future(call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'RightMouseButton'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': seconds}))

    def stand(x, y):
        pawn.set_actor_location(V(x, y, 92.15), False, True)

    # 0 not aiming: no line
    stand(0, 0); comp.call_method('ResetTurn'); comp.call_method('Snap'); await asyncio.sleep(0.5); await settle()
    res['tests']['not_aiming'] = {'line_visible': lc.is_visible(), 'dot_visible': dc.is_visible()}
    # 1 dummy in the open (Target_Near_8m) + 5 the rifle coming up (sampled from the press)
    dm = by['Target_Near_8m']; dl = dm.get_actor_location()
    comp.set_editor_property('DebugCursorX', 0.0, NV)
    await aim_at((dl.x, dl.y, dl.z + 120), 4)
    h = hold(5.0)
    raise_samples = []
    t0 = time.time()
    while time.time() - t0 < 0.8:
        await asyncio.sleep(0.02)
        mz = rmesh.get_socket_location('Muzzle')
        if lc.is_visible():
            a = lc.get_world_location() - lc.get_forward_vector() * (lc.get_world_scale().x * 50.0)
            raise_samples.append((round(time.time() - t0, 2), round((a - mz).length(), 2), round(mz.z, 1)))
    res['tests']['rifle_coming_up'] = {'n': len(raise_samples), 'max_start_off_muzzle_cm': max([s[1] for s in raise_samples]) if raise_samples else None, 'muzzle_z_first_last': [raise_samples[0][2], raise_samples[-1][2]] if raise_samples else None, 'samples': raise_samples[::6]}
    await aim_at((dl.x, dl.y, dl.z + 120), 4)
    st = line_state(rmesh.get_socket_location('Muzzle'))
    stt = weapon.get_editor_property('ShotTarget'); a = V(*st['start']); b = V(*st['end']); d = b - a; d = d * (1.0 / max(d.length(), 1e-3))
    st['shot_target'] = r1(stt); st['shot_target_off_line_cm'] = round(((stt - a) - d * (stt - a).dot(d)).length(), 2)
    res['tests']['dummy_open'] = st
    await shot('aim_1_dummy_open')
    await h
    # 2 floor beside the dummy (150 cm to its side)
    h = hold(4.0); await asyncio.sleep(0.3)
    await aim_at((dl.x + 0, dl.y + 170, 0.0), 6)
    st = line_state(rmesh.get_socket_location('Muzzle')); st['aim_point'] = r1(pawn.get_editor_property('AimPoint')); st['shot_target'] = r1(weapon.get_editor_property('ShotTarget'))
    res['tests']['floor_beside_dummy'] = st
    await h
    # 3 a wall: House A's front, from 6 m in front of it
    stand(1240, 3800); comp.call_method('ResetTurn'); comp.call_method('Snap'); await asyncio.sleep(0.5); await settle()
    wh = unreal.SystemLibrary.line_trace_single(gw, V(1240, 3800, 150), V(1240, 2000, 150), unreal.TraceTypeQuery.TRACE_TYPE_QUERY1, False, [pawn], unreal.DrawDebugTrace.NONE, True)
    wall_y = wh.to_tuple()[4].y if wh else 3200.0
    res['wall_face_y'] = round(wall_y, 1)
    h = hold(4.5); await asyncio.sleep(0.3)
    await aim_at((1400, wall_y, 160), 6)
    st = line_state(rmesh.get_socket_location('Muzzle'))
    res['tests']['wall'] = st
    await shot('aim_2_wall')
    await h
    # 4 pressed against the wall, aiming into it
    stand(1240, wall_y + 42); await asyncio.sleep(0.6); await settle()
    h = hold(4.0); await asyncio.sleep(0.3)
    await aim_at((1240, wall_y - 300, 100), 6)
    mz = rmesh.get_socket_location('Muzzle')
    st = line_state(mz); st['muzzle'] = r1(mz); st['muzzle_past_wall'] = mz.y < wall_y; st['soldier'] = r1(pawn.get_actor_location())
    res['tests']['pressed_against_wall'] = st
    await h
    # 6 the Hornet: get in, aim at the 15 m dummy
    hn = by['Hornet_Test']; hl = hn.get_actor_location()
    stand(hl.x - 180, hl.y); await asyncio.sleep(0.5)
    await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'E'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 0.1})
    await asyncio.sleep(0.8)
    res['riding'] = pawn.get_attach_parent_actor() is not None and pawn.get_attach_parent_actor().get_actor_label() == 'Hornet_Test'
    comp.call_method('ResetTurn'); comp.call_method('Snap'); await asyncio.sleep(0.4); await settle()
    d15 = by['Hornet_Dummy_15m'].get_actor_location()
    h = hold(5.0); await asyncio.sleep(0.3)
    await aim_at((d15.x, d15.y, d15.z + 120), 7)
    hm = [c for c in hn.get_components_by_class(unreal.SkeletalMeshComponent)][0]
    st = line_state(hm.get_socket_location('muzzle'))
    st['weapon_in_use'] = line.get_editor_property('WeaponInUse').get_actor_label() if line.get_editor_property('WeaponInUse') else None
    st['shot_pitch_yaw'] = [round(hn.get_editor_property('ShotPitchDeg'), 2), round(hn.get_editor_property('ShotYawDeg'), 2)]
    a = V(*st['start']); b = V(*st['end']); dd = b - a; dd = dd * (1.0 / max(dd.length(), 1e-3))
    fwd = unreal.MathLibrary.get_forward_vector(unreal.Rotator(0, hn.get_editor_property('ShotPitchDeg'), hn.get_editor_property('ShotYawDeg')))
    st['line_vs_fan_middle_deg'] = round(math.degrees(math.acos(max(-1.0, min(1.0, dd.dot(fwd))))), 3)
    res['tests']['hornet'] = st
    await shot('aim_3_hornet')
    await h
except Exception:
    res['error'] = traceback.format_exc()[-2000:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(OUT + 'play_results.json', 'w'), indent=1, default=str)
RESULT = res
