# Part 3 in Play: step, pellets, charge, slug, kick, weak moment, charge drop, corner vision, cost, and six captures.
import unreal, json, os, math, traceback, datetime
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Hornet_1214/'
CAP = ROOT + 'captures/'
LOG = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_log_dir()) + 'ShambleFrontlinesUnreal.log'
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
DO_CAPTURES = globals().get('DO_CAPTURES', True)
res = {'start': datetime.datetime.now().strftime('%H:%M:%S'), 'captures': []}
started = False

async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)

async def press(key, dur=0.05):
    return await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': key}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': dur})

def hold(keys, dur):
    return asyncio.ensure_future(call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': k}, 'value': {'x': 1, 'y': 0, 'z': 0}} for k in keys], 'durationSeconds': dur}))

try:
    lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
    res['window_before'] = (lps.get_editor_property('new_window_width'), lps.get_editor_property('new_window_height'))
    lps.set_editor_property('new_window_width', 1920); lps.set_editor_property('new_window_height', 1080)
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    now = lambda: unreal.GameplayStatics.get_time_seconds(w)
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    pcm = unreal.GameplayStatics.get_player_camera_manager(w, 0)
    cam = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera').generated_class())[0]
    vc = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Vision/BPC_Vision').generated_class())[0]
    cam.set_editor_property('bDebugCursorOverride', True, N)
    cam.set_editor_property('DebugCursorX', 0.0, N); cam.set_editor_property('DebugCursorY', 0.0, N)
    hcls = unreal.load_asset('/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet').generated_class()
    h = unreal.GameplayStatics.get_all_actors_of_class(w, hcls)[0]
    mesh = h.get_editor_property('mesh')
    dcls = unreal.load_asset('/Game/Shamble/Weapons/Targets/BP_TargetDummy').generated_class()
    dummies = {d.get_actor_label(): d for d in unreal.GameplayStatics.get_all_actors_of_class(w, dcls)}
    D = {k: dummies['Hornet_Dummy_%dm' % k] for k in (5, 15, 25, 35)}
    health = lambda: {k: round(d.get_editor_property('Health'), 1) for k, d in D.items()}
    await ticks(10)

    def put(x, y, yaw):
        h.set_editor_property('Speed', 0.0, N); h.set_editor_property('LeanDeg', 0.0, N); h.set_editor_property('LeanVelDegS', 0.0, N)
        h.set_actor_location_and_rotation(V(x, y, 141.0), unreal.Rotator(0, 0, yaw), False, True)

    def aim(p):
        h.set_editor_property('AimOverride', p, N)
        h.set_editor_property('bAimOverride', True, N)

    # in
    hl = h.get_actor_location()
    pawn.set_actor_location(V(hl.x + 180, hl.y, 92.15), False, True)
    await ticks(10)
    await press('E'); await ticks(8)
    res['driven'] = h.get_editor_property('bDriven')

    # camera turned 154 degrees so it looks north, along the test lanes
    start = -0.233
    cam.set_editor_property('bTurnHeld', False, N); cam.set_editor_property('DebugCursorX', start, N); await ticks(3)
    cam.set_editor_property('bTurnHeld', True, N); await ticks(3)
    x = start; target = start + 0.0303 * 15.4
    while x < target - 1e-6:
        x = min(target, x + 0.03); cam.set_editor_property('DebugCursorX', x, N); await ticks(3)
    cam.set_editor_property('bTurnHeld', False, N); await ticks(2)
    cam.set_editor_property('DebugCursorX', 0.0, N); cam.set_editor_property('DebugCursorY', 0.0, N)
    await ticks(30)
    res['cam_yaw'] = round(pcm.get_camera_rotation().yaw, 1)

    # 1 the step and the curb
    put(-2700, -1700, 90.0); await ticks(5)
    t = hold(['W'], 3.0); zs = []
    while not t.done():
        await asyncio.sleep(0.03); l = h.get_actor_location(); zs.append((round(l.y, 1), round(l.z, 1)))
    await t
    res['step'] = {'max_z': max(z for _, z in zs), 'z_on_curb': max(z for y, z in zs if -1100 < y < -900), 'end_y': zs[-1][0], 'end_z': zs[-1][1]}

    # 2 pellets: one tap at each of the 5, 15 and 25 m dummies
    put(-3500, -2000, 90.0); await ticks(10)
    res['health_start'] = health()
    taps = {}
    for k in (5, 15, 25):
        aim(D[k].get_actor_location() + V(0, 0, 125)); await ticks(15)
        before = health(); shots = h.get_editor_property('ShotsFired')
        await press('LeftMouseButton'); await asyncio.sleep(0.6)
        taps[k] = {'before': before[k], 'after': health()[k], 'shots': h.get_editor_property('ShotsFired') - shots,
                   'gun_yaw': round(h.get_editor_property('GunYawDeg'), 1), 'shot_pitch': round(h.get_editor_property('ShotPitchDeg'), 2),
                   'dist_from_muzzle_cm': round((D[k].get_actor_location() + V(0, 0, 125) - mesh.get_socket_location('muzzle')).length())}
    res['pellet_taps'] = taps
    # half charge at 15 m: the fan at about half width
    aim(D[15].get_actor_location() + V(0, 0, 125)); await ticks(10)
    before = health()[15]
    await press('LeftMouseButton', 0.5); await asyncio.sleep(0.6)
    res['half_charge_15m'] = {'before': before, 'after': health()[15]}
    # 3 the slug at 35 m, the kick, and the weak moment
    aim(D[35].get_actor_location() + V(0, 0, 125)); await ticks(15)
    l0 = h.get_actor_location(); before = health()[35]; shots = h.get_editor_property('ShotsFired')
    await press('LeftMouseButton', 1.15)
    await ticks(2)
    l1 = h.get_actor_location()
    res['slug'] = {'before': before, 'after': health()[35], 'shots': h.get_editor_property('ShotsFired') - shots, 'lean_right_after': round(h.get_editor_property('LeanDeg'), 1),
                   'slide_cm': round((l1 - l0).length(), 2), 'gun_yaw': round(h.get_editor_property('GunYawDeg'), 1), 'dist_from_muzzle_cm': round((D[35].get_actor_location() + V(0, 0, 125) - mesh.get_socket_location('muzzle')).length())}
    shots = h.get_editor_property('ShotsFired')
    await asyncio.sleep(0.2)
    await press('LeftMouseButton')
    await ticks(3)
    res['slug']['tap_in_weak_moment_shots'] = h.get_editor_property('ShotsFired') - shots
    y0 = h.get_actor_rotation().yaw
    await press('D', 0.3)
    res['slug']['turn_deg_in_0p3s_weak'] = round(h.get_actor_rotation().yaw - y0, 1)
    await asyncio.sleep(1.0)
    y0 = h.get_actor_rotation().yaw
    await press('A', 0.3)
    res['slug']['turn_deg_in_0p3s_after'] = round(h.get_actor_rotation().yaw - y0, 1)
    # the slug while driving at full speed: the speed lost
    put(-3100, -2400, 90.0); await ticks(5)
    aim(V(-3100, 3000, 300))
    tw = hold(['W'], 4.0)
    await asyncio.sleep(1.9)
    sp_before = h.get_editor_property('Speed')
    tf = hold(['LeftMouseButton'], 1.1)
    sp = []
    while not tf.done():
        await asyncio.sleep(0.02); sp.append(round(h.get_editor_property('Speed')))
    await tf
    for _ in range(10):
        await asyncio.sleep(0.02); sp.append(round(h.get_editor_property('Speed')))
    await tw
    res['slug_driving'] = {'speed_before': round(sp_before), 'speed_min_after': min(sp[-12:]), 'samples_after': sp[-12:]}
    # 4 getting out drops a charge
    put(-3500, -2000, 90.0); await ticks(10)
    await asyncio.sleep(0.5)
    tf = hold(['LeftMouseButton'], 0.6)
    await asyncio.sleep(0.25)
    charging_before = h.get_editor_property('bCharging')
    await press('E'); await ticks(4)
    res['charge_drop'] = {'charging_before_exit': charging_before, 'charging_after_exit': h.get_editor_property('bCharging'), 'driven': h.get_editor_property('bDriven')}
    await tf
    await asyncio.sleep(0.3)
    shots = h.get_editor_property('ShotsFired')
    await ticks(5)
    res['charge_drop']['shots_after_release_outside'] = h.get_editor_property('ShotsFired') - shots
    # back in
    hl = h.get_actor_location(); pawn.set_actor_location(V(hl.x + 180, hl.y, 92.15), False, True); await ticks(8)
    await press('E'); await ticks(8)
    res['back_in'] = h.get_editor_property('bDriven')
    # 5 the corner dummy while driving: House B's south-east corner, the gun aimed at the dummy
    en = list(vc.get_editor_property('Enemies'))
    ci = [i for i, e in enumerate(en) if e.get_actor_label() == 'Vision_Corner'][0]
    corner = en[ci]
    aim(corner.get_actor_location() + V(0, 0, 125))
    steps = []
    for xx in range(5600, 6001, 10):
        h.set_actor_location_and_rotation(V(xx, 5000, 141.0), unreal.Rotator(0, 0, 0), False, True)
        await ticks(3)
        steps.append((xx, list(vc.get_editor_property('Seen'))[ci], round(h.get_editor_property('VisionEye').get_world_location().x, 1) if False else None))
    first = [s[0] for s in steps if s[1]]
    eye = vc.call_method('GetEye')
    res['corner_while_driving'] = {'first_seen_hornet_x': first[0] if first else None, 'eye_at_first': [round(v, 1) for v in eye[0].to_tuple()] if isinstance(eye, tuple) else str(eye)}
    # 6 cost: one Hornet driving and firing, stat dumpave over 120 frames
    put(-3100, -2400, 90.0); await ticks(5)
    aim(V(-3100, 3000, 150))
    size0 = os.path.getsize(LOG)
    tw = hold(['W'], 3.0)
    unreal.SystemLibrary.execute_console_command(w, 'stat dumpave -num=120 -ms=0')
    for _ in range(4):
        await asyncio.sleep(0.5); await press('LeftMouseButton')
    await tw
    await asyncio.sleep(1.0)
    f = open(LOG, encoding='utf-8', errors='ignore'); f.seek(size0); txt = f.read(); f.close()
    keys = ('BP_Hornet_C', 'ABP_Hornet', 'BPC_Vision_C/', 'World Tick Time', 'CharacterMovement', 'FirePellets', 'UpdateAim', 'UpdateDrive', 'LedgeAhead')
    res['cost'] = [l.split('LogStats:')[1].strip()[:150] for l in txt.splitlines() if 'LogStats' in l and any(k in l for k in keys)][:40]
    if not DO_CAPTURES:
        raise RuntimeError('dry run done')

    async def shot(name):
        p = CAP + name + '.png'
        if os.path.exists(p): os.remove(p)
        unreal.SystemLibrary.execute_console_command(w, 'HighResShot 1920x1080 filename="%s"' % p)
        last = -1
        for _ in range(150):
            await asyncio.sleep(0.1)
            if os.path.exists(p):
                s = os.path.getsize(p)
                if s == last and s > 0: break
                last = s
        res['captures'].append((name, os.path.exists(p), os.path.getsize(p) if os.path.exists(p) else 0, datetime.datetime.now().strftime('%H:%M:%S')))

    # C1 lean while speeding up, C2 lean while braking
    h.set_editor_property('bAimOverride', False, N)
    put(-3100, -2400, 90.0); await ticks(10)
    aim(V(-3100, 3000, 150))
    tw = hold(['W'], 1.6)
    lean_up = None
    while not tw.done():
        await asyncio.sleep(0.01)
        if h.get_editor_property('LeanDeg') <= -11.0 and lean_up is None:
            lean_up = round(h.get_editor_property('LeanDeg'), 1); await shot('p3_lean_speeding_up')
    await tw
    ts = hold(['S'], 0.8)
    lean_br = None
    while not ts.done():
        await asyncio.sleep(0.01)
        if h.get_editor_property('LeanDeg') >= 20.0 and lean_br is None:
            lean_br = round(h.get_editor_property('LeanDeg'), 1); await shot('p3_lean_braking')
    await ts
    res['lean_at_capture'] = (lean_up, lean_br)
    # C3/C4 the gun at its limits: right and up, then left and down (targets beyond the limits)
    put(-3500, -2000, 90.0); await ticks(10)
    p = h.get_actor_location()
    aim(p + V(-2000 * math.sin(math.radians(80)) * -1, 2000 * math.cos(math.radians(80)), 2500))
    aim(V(p.x - 2000 * math.cos(math.radians(90 + 80 - 180)), p.y + 2000 * math.sin(math.radians(90 - 80)), 2500))
    await ticks(20)
    res['limit_right_up'] = (round(h.get_editor_property('GunYawDeg'), 1), round(h.get_editor_property('GunNodDeg'), 1), [round(v, 1) for v in (mesh.get_socket_location('muzzle') - h.get_actor_location()).to_tuple()])
    await shot('p3_gun_limit_right_up')
    aim(V(p.x + 2000 * math.cos(math.radians(10)), p.y + 2000 * math.sin(math.radians(10)), -1500))
    await ticks(20)
    res['limit_left_down'] = (round(h.get_editor_property('GunYawDeg'), 1), round(h.get_editor_property('GunNodDeg'), 1), [round(v, 1) for v in (mesh.get_socket_location('muzzle') - h.get_actor_location()).to_tuple()])
    await shot('p3_gun_limit_left_down')
    # C5 the pellet fan at the 15 m dummy, C6 the beam at the 35 m dummy (effects held for the picture)
    for n, v in (('TracerTimeS', 4.0), ('HitMarkTimeS', 4.0), ('BeamTimeS', 4.0)):
        h.set_editor_property(n, v, N)
    aim(D[15].get_actor_location() + V(0, 0, 125)); await ticks(20)
    await asyncio.sleep(0.5)
    await press('LeftMouseButton'); await asyncio.sleep(0.25)
    await shot('p3_pellet_fan_15m')
    await asyncio.sleep(4.2)
    aim(D[35].get_actor_location() + V(0, 0, 125)); await ticks(20)
    await press('LeftMouseButton', 1.15); await asyncio.sleep(0.2)
    await shot('p3_beam_35m')
except Exception:
    res['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    try:
        lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
        lps.set_editor_property('new_window_width', res['window_before'][0]); lps.set_editor_property('new_window_height', res['window_before'][1])
    except Exception:
        pass
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(ROOT + 'gun_results.json', 'w'), indent=1, default=str)
RESULT = res
