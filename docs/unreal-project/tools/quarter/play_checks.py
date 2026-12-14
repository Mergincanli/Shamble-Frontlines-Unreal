import unreal, json, os, time, asyncio, math, traceback, importlib.util

out = {'clock': time.strftime('%H:%M:%S')}
proj = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())
d = proj + 'Saved/QuarterUpdate/'
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
eas = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
dummy_cls = unreal.load_asset('/Game/Shamble/Weapons/Targets/BP_TargetDummy').generated_class()
IA_MOVE = '/Game/Shamble/Core/Input/Actions/IA_Move.IA_Move'

# temporary dummies (never saved): behind House B's left ground-floor open window, behind the shelf's open balcony
TMP = {'TMP_Dummy_Window': (4750.0, 5560.0, 0.0), 'TMP_Dummy_Balcony': (1400.0, -3120.0, 0.0)}
for a in eas.get_all_level_actors():
    if a.get_actor_label().startswith('TMP_'):
        eas.destroy_actor(a)
for lab, p in TMP.items():
    a = eas.spawn_actor_from_class(dummy_cls, unreal.Vector(*p))
    a.set_actor_label(lab)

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
    out['viewport'] = [vs.x, vs.y]

    def loc():
        l = pawn.get_actor_location(); return (l.x, l.y, l.z)

    def put(x, y, z=92.15):
        pawn.set_actor_location(unreal.Vector(x, y, z), False, True)
        comp.call_method('ResetTurn'); comp.call_method('Snap')

    async def settle(maxs=6.0):
        t0 = time.time()
        while time.time() - t0 < maxs and not fp.settled(comp):
            await asyncio.sleep(0.05)
        await asyncio.sleep(0.2)

    async def move(x, y, secs):
        return await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'action': {'refPath': IA_MOVE}, 'value': {'x': x, 'y': y, 'z': 0}}], 'durationSeconds': secs})

    # ---- how the move input maps to world directions (free ground, turn 0)
    put(2600.0, 4500.0); await asyncio.sleep(0.5)
    basis = {}
    for name, v in (('y', (0.0, 1.0)), ('x', (1.0, 0.0))):
        a0 = loc()
        r = await move(v[0], v[1], 0.5)
        await asyncio.sleep(0.4)
        a1 = loc()
        dx, dy = a1[0] - a0[0], a1[1] - a0[1]
        n = math.hypot(dx, dy)
        basis[name] = (dx / n, dy / n) if n > 1 else (0.0, 0.0)
        out['move_' + name] = {'moved': round(n, 1), 'dir': [round(basis[name][0], 3), round(basis[name][1], 3)], 'handled': r['entries'][0]['handledTicks'] if isinstance(r, dict) and 'entries' in r else str(r)[:120]}
    F, Rv = basis['y'], basis['x']
    det = Rv[0] * F[1] - Rv[1] * F[0]

    def inp(dx, dy):
        n = math.hypot(dx, dy); dx /= n; dy /= n
        ix = (dx * F[1] - dy * F[0]) / det
        iy = (Rv[0] * dy - Rv[1] * dx) / det
        m = max(abs(ix), abs(iy), 1e-6)
        return ix / m if m > 1 else ix, iy / m if m > 1 else iy

    async def walk(name, a, b):
        put(a[0], a[1]); await asyncio.sleep(0.6)
        s0 = loc()
        dist = math.hypot(b[0] - a[0], b[1] - a[1])
        ux, uy = (b[0] - a[0]) / dist, (b[1] - a[1]) / dist
        ix, iy = inp(ux, uy)
        secs = dist / 630.0 + 0.25
        task = asyncio.ensure_future(move(ix, iy, secs))
        samples = []
        t0 = time.time()
        while not task.done() and time.time() - t0 < secs + 3:
            l = loc(); v = pawn.get_velocity()
            along = (l[0] - a[0]) * ux + (l[1] - a[1]) * uy
            side = -(l[0] - a[0]) * uy + (l[1] - a[1]) * ux
            samples.append((round(time.time() - t0, 2), round(along, 1), round(side, 1), round(math.hypot(v.x, v.y)), round(l[2], 1)))
            await asyncio.sleep(0.04)
        await task
        await asyncio.sleep(0.4)
        e = loc()
        mid = [s for s in samples if 150 < s[1] < dist - 60]
        res = {'start': [round(v, 1) for v in s0], 'end': [round(v, 1) for v in e], 'asked_cm': round(dist), 'went_cm': round(math.hypot(e[0] - s0[0], e[1] - s0[1])),
               'max_side_cm': max(abs(s[2]) for s in samples) if samples else None,
               'min_speed_mid': min(s[3] for s in mid) if mid else None, 'max_speed': max(s[3] for s in samples) if samples else None,
               'z_range': [min(s[4] for s in samples), max(s[4] for s in samples)] if samples else None, 'n': len(samples),
               'input': [round(ix, 3), round(iy, 3)]}
        res['trace'] = [list(s) for s in samples[::3]]
        out['walk_' + name] = res

    # House B origin (4600, 6200). Corner entrance: diagonal from (0,-240) to (240,0), centre (120,-120), outward (-1,+1)
    await walk('free_ground', (2600.0, 4300.0), (3100.0, 3800.0))
    await walk('B_corner_in', (4600.0 + 120 - 212, 6200.0 - 120 + 212), (4600.0 + 120 + 283, 6200.0 - 120 - 283))
    await walk('B_frontdoor_out', (5240.0, 5900.0), (5240.0, 6550.0))
    await walk('B_frontdoor_in', (5240.0, 6550.0), (5240.0, 5900.0))
    await walk('B_corner_out', (4600.0 + 120 + 283, 6200.0 - 120 - 283), (4600.0 + 120 - 212, 6200.0 - 120 + 212))

    # ---- shots
    rad_per_px = comp.get_editor_property('Settings').get_editor_property('TurnRadPerPixel')

    async def turn_by(deg):
        delta = math.radians(deg) / (vs.x / 2.0 * rad_per_px)
        x0 = -delta / 2.0
        comp.set_editor_property('bTurnHeld', False, NV); comp.set_editor_property('DebugCursorX', x0, NV)
        await asyncio.sleep(0.12)
        comp.set_editor_property('bTurnHeld', True, NV)
        await asyncio.sleep(0.12)
        comp.set_editor_property('DebugCursorX', x0 + delta, NV)
        await asyncio.sleep(0.12)
        comp.set_editor_property('bTurnHeld', False, NV)
        await asyncio.sleep(0.1)
        comp.set_editor_property('DebugCursorX', 0.0, NV)
        await settle()
        return fp.cam_pose()['turn_deg']

    def project(P):
        pose = fp.cam_pose()
        rel = [P[i] - pose['loc'][i] for i in range(3)]
        X = sum(rel[i] * pose['f'][i] for i in range(3)); Y = sum(rel[i] * pose['r'][i] for i in range(3)); Z = sum(rel[i] * pose['u'][i] for i in range(3))
        th = math.tan(math.radians(pose['fov']) / 2.0)
        tv = th * vs.y / vs.x
        return (Y / X) / th, (Z / X) / tv

    def pie_dummy(p):
        best = None
        for a in unreal.GameplayStatics.get_all_actors_of_class(gw, dummy_cls):
            l = a.get_actor_location()
            dd = math.hypot(l.x - p[0], l.y - p[1])
            if best is None or dd < best[0]:
                best = (dd, a)
        return best[1]

    async def shot(name, stand, turn_deg, target, dummy_at):
        res = {}
        put(stand[0], stand[1]); await asyncio.sleep(0.6); await settle()
        res['turn'] = round(await turn_by(turn_deg), 2) if abs(turn_deg) > 0.01 else 0.0
        weapon = pawn.get_editor_property('Weapon')
        dm = pie_dummy(dummy_at)
        res['dummy_before'] = dm.get_editor_property('Health')
        n0 = weapon.get_editor_property('ShotsFired')
        hold = asyncio.ensure_future(call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'RightMouseButton'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 5.2}))
        await asyncio.sleep(0.3)
        for i in range(8):
            cx, cy = project(target)
            comp.set_editor_property('DebugCursorX', cx, NV); comp.set_editor_property('DebugCursorY', cy, NV)
            await asyncio.sleep(0.42)
        res['cursor'] = [round(cx, 3), round(cy, 3)]
        ap = pawn.get_editor_property('AimPoint'); stg = weapon.get_editor_property('ShotTarget')
        res['aim_held'] = comp.get_editor_property('bAimHeld')
        res['aim_point'] = [round(ap.x, 1), round(ap.y, 1), round(ap.z, 1)]
        res['shot_target'] = [round(stg.x, 1), round(stg.y, 1), round(stg.z, 1)]
        mesh = [c for c in weapon.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'Mesh'][0]
        mz = mesh.get_socket_location('Muzzle')
        res['muzzle'] = [round(mz.x, 1), round(mz.y, 1), round(mz.z, 1)]
        await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'LeftMouseButton'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 0.05})
        await asyncio.sleep(0.25)
        hm = [c for c in weapon.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'HitMark'][0]
        hl = hm.get_world_location()
        res['shots'] = weapon.get_editor_property('ShotsFired') - n0
        res['hit_mark'] = [round(hl.x, 1), round(hl.y, 1), round(hl.z, 1)]
        res['hit_mark_visible'] = hm.is_visible()
        res['dummy_after'] = dm.get_editor_property('Health')
        res['soldier'] = [round(v, 1) for v in loc()]
        await hold
        comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
        await asyncio.sleep(0.3)
        out['shot_' + name] = res

    # window: House B left wall, ground floor (faces -x). Camera turned to look toward +x
    await shot('window_B_left', (4000.0, 5560.0), 64.0, (4720.0, 5560.0, 130.0), TMP['TMP_Dummy_Window'])
    # balcony: the shelf's SM_Kit_Wall_BalconyOpen at (1200, -3000, 8), faces +y. Camera turned to look toward -y
    await shot('balcony_shelf', (1400.0, -2400.0), -26.0, (1400.0, -3090.0, 150.0), TMP['TMP_Dummy_Balcony'])

    # ---- sight lines from the ground into House B's storey 2 open balcony (back wall, centre x 5240, outer face y 5320, floor z 350)
    lines = []
    for dist in (400, 600, 800, 1000, 1200, 1500, 2000):
        for hz in (120, 165):
            s = unreal.Vector(5240.0, 5320.0 - dist, 145.0); e = unreal.Vector(5240.0, 5320.0 + 110.0, 350.0 + hz)
            hit = unreal.SystemLibrary.line_trace_single(gw, s, e, unreal.TraceTypeQuery.TRACE_TYPE_QUERY1, False, [pawn], unreal.DrawDebugTrace.NONE, True)
            t = hit.to_tuple() if hit else None
            if t and t[0]:
                lines.append([dist, hz, 'stopped', t[9].get_actor_label() if t[9] else None, [round(t[5].x), round(t[5].y), round(t[5].z)]])
            else:
                lines.append([dist, hz, 'clear'])
    out['balcony_B_sightlines'] = lines
except Exception:
    out['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            out['stop_error'] = traceback.format_exc()[-300:]
    for a in eas.get_all_level_actors():
        if a.get_actor_label().startswith('TMP_'):
            eas.destroy_actor(a)
out['clock_end'] = time.strftime('%H:%M:%S')
json.dump(out, open(d + 'play_checks.json', 'w'), indent=1)
RESULT = json.dumps(out)
