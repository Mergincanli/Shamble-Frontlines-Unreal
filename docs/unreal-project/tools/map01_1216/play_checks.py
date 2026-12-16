# Map 01 blockout, checks in Play (no captures). Set PART before running: 'walks', 'water' or 'ramps'.
#  walks : from start C along the routes in routes.json at full walking speed (630 cm/s), timed with the game clock
#  water : at 49 points around all seven shores the soldier is pushed into the water for 0.8 s, then jumps and pushes on
#  ramps : the soldier up each of the six ramps; the Hornet up each ramp and into a lake; a shot across a lake at a dummy
# TMP_ actors (the Hornet, the dummy) are put into the editor level before Play and deleted after; nothing is saved.
import unreal, json, math, time, traceback
PART = globals().get('PART', 'walks')
DOCS = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/docs/tools/map01_1216/'
L = json.load(open(DOCS + '../../Claude outputs/Map01/Map01_Layout.json', encoding='utf-8'))
R = json.load(open(DOCS + 'routes.json', encoding='utf-8'))
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
V = unreal.Vector
eas = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
res = {'part': PART}
tmp = []

def area(p): return 0.5 * sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))
def ccw(p): return list(p) if area(p) > 0 else list(reversed(p))
def inside(pt, poly):
    x, y = pt; n = len(poly); r = False
    for i in range(n):
        x1, y1 = poly[i]; x2, y2 = poly[(i + 1) % n]
        if (y1 > y) != (y2 > y) and x < x1 + (y - y1) * (x2 - x1) / (y2 - y1):
            r = not r
    return r
def on_land(pm):
    return inside(pm, L['coast']) and not any(inside(pm, lk) for lk in L['lakes'])
def rect(c, yaw, ln, wd):
    a = math.radians(yaw); ux, uy = math.cos(a), math.sin(a); vx, vy = -uy, ux
    return [(c[0] + i * ln / 2 * ux + j * wd / 2 * vx, c[1] + i * ln / 2 * uy + j * wd / 2 * vy) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
SOLID = [L['plateau']] + [h['poly'] for h in L['hills']] + [c['poly'] for c in L['cover']] + [rect(s['center'], s['yaw'], s['length'] + 2, s['width'] + 2) for s in L['structures']]
def free(pm):
    return on_land(pm) and not any(inside(pm, s) for s in SOLID)

# ------------------------------------------------ TMP actors before Play
lake = L['lakes'][2]
def lake_chord():
    # a straight line across lake 2: both ends 3 m inland and free, open water in between; the one nearest 35 m long
    xs = [p[0] for p in lake]; ys = [p[1] for p in lake]
    best = None
    for gx in range(int(min(xs)), int(max(xs)) + 1, 5):
        for gy in range(int(min(ys)), int(max(ys)) + 1, 5):
            c = (gx, gy)
            if not inside(c, lake): continue
            for k in range(0, 180, 10):
                a = math.radians(k); d = (math.cos(a), math.sin(a)); ends = []
                for sgn in (1, -1):
                    t = 0.0
                    while inside((c[0] + sgn * d[0] * t, c[1] + sgn * d[1] * t), lake) and t < 120:
                        t += 0.25
                    ends.append((c[0] + sgn * d[0] * (t + 3.0), c[1] + sgn * d[1] * (t + 3.0)))
                if not all(free(e) for e in ends): continue
                ln = math.hypot(ends[0][0] - ends[1][0], ends[0][1] - ends[1][1])
                if best is None or abs(ln - 35.0) < abs(best[0] - 35.0):
                    best = (ln, ends)
    return best
if PART == 'ramps':
    chord = lake_chord()
    res['shot_line_m'] = [round(chord[0], 1), [[round(v, 1) for v in e] for e in chord[1]]]
    dummy_cls = unreal.load_class(None, '/Game/Shamble/Weapons/Targets/BP_TargetDummy.BP_TargetDummy_C')
    hornet_cls = unreal.load_class(None, '/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet.BP_Hornet_C')
    far = chord[1][1]
    d = eas.spawn_actor_from_class(dummy_cls, V(far[0] * 100, far[1] * 100, 0.0), unreal.Rotator(0, 0, 0)); d.set_actor_label('TMP_Dummy'); tmp.append(d)
    h = eas.spawn_actor_from_class(hornet_cls, V(-14000.0, -500.0, 150.0), unreal.Rotator(0, 0, 0)); h.set_actor_label('TMP_Hornet'); tmp.append(h)

started = False
try:
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 2.0})
    started = True
    gw = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    pc = unreal.GameplayStatics.get_player_controller(gw, 0)
    pawn = unreal.GameplayStatics.get_player_pawn(gw, 0)
    cam = pawn.get_editor_property('ShambleCamera')
    cam.set_editor_property('bDebugCursorOverride', True, NV); cam.set_editor_property('DebugCursorX', 0.0, NV); cam.set_editor_property('DebugCursorY', 0.0, NV)
    now = lambda: unreal.GameplayStatics.get_time_seconds(gw)
    def loc():
        l = pawn.get_actor_location(); return (l.x, l.y, l.z)
    def put(x, y, z=92.15, yaw=None):
        pawn.set_actor_location(V(x, y, z), False, True)
        pawn.get_movement_component().stop_movement_immediately()
        cam.call_method('Snap')
    async def frames(n):
        for _ in range(n):
            await asyncio.sleep(0.001)
    res['start'] = [round(v, 1) for v in loc()]
    res['max_walk_speed'] = pawn.get_movement_component().get_editor_property('max_walk_speed')
    await asyncio.sleep(1.0)

    async def walk(points_m, stop_m=0.4, timeout=90.0, up=None):
        # steer with movement input every frame toward the next point; returns game seconds to arrive
        pts = [(p[0] * 100.0, p[1] * 100.0) for p in points_m]
        k = 1; t0 = now(); speeds = []; snag = 0; zmax = -1e9
        while now() - t0 < timeout:
            x, y, z = loc(); zmax = max(zmax, z)
            tx, ty = pts[k]
            dx, dy = tx - x, ty - y; dist = math.hypot(dx, dy)
            last = k == len(pts) - 1
            if dist < (stop_m * 100.0 if last else 80.0):
                if last: break
                k += 1; continue
            pawn.add_movement_input(V(dx / dist, dy / dist, 0.0), 1.0, False)
            v = pawn.get_velocity(); sp = math.hypot(v.x, v.y); speeds.append(sp)
            if now() - t0 > 0.6 and sp < 450 and dist > 150:
                snag += 1
            await asyncio.sleep(0.001)
        return {'s': round(now() - t0, 2), 'arrived': now() - t0 < timeout, 'end': [round(v, 1) for v in loc()], 'top_speed': round(max(speeds) if speeds else 0),
                'slow_frames': snag, 'zmax': round(zmax, 1)}

    if PART == 'walks':
        C = L['team_starts'][0]['center']
        for name in ('ramp_foot_C', 'spot_C_first', 'spot_C_second', 'start_A_ground'):
            put(C[0] * 100, C[1] * 100)
            await asyncio.sleep(0.6)
            r = await walk(R['routes'][name]['waypoints_m'])
            r['layout_m'] = R['routes'][name]['length_m']; r['layout_s'] = R['routes'][name]['time_at_6_3_s']
            res[name] = r

    if PART == 'water':
        tests = []; fails = []
        for ri, (ring, water_inside) in enumerate([(L['coast'], False)] + [(lk, True) for lk in L['lakes']]):
            p = ccw(ring)
            for i in range(0, len(p), max(1, len(p) // 6)):
                a, b = p[i], p[(i + 1) % len(p)]
                dx, dy = b[0] - a[0], b[1] - a[1]; ln = math.hypot(dx, dy)
                if ln < 1.0: continue
                nx, ny = dy / ln, -dx / ln
                if water_inside: nx, ny = -nx, -ny
                mx, my = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
                st = (mx - nx * 1.5, my - ny * 1.5)
                if not free(st):
                    continue
                put(st[0] * 100, st[1] * 100); await frames(3)
                t0 = now()
                while now() - t0 < 0.8:
                    pawn.add_movement_input(V(nx, ny, 0.0), 1.0, False); await asyncio.sleep(0.001)
                pawn.jump()
                t0 = now()
                while now() - t0 < 0.9:
                    pawn.add_movement_input(V(nx, ny, 0.0), 1.0, False); await asyncio.sleep(0.001)
                await frames(5)
                x, y, z = loc()
                pm = (x / 100.0, y / 100.0)
                into = (pm[0] - mx) * nx + (pm[1] - my) * ny          # metres past the shore line toward the water (negative = still on land)
                ok = on_land(pm) and z > 60 and into < 0
                tests.append([ri, i, round(into, 2), round(z, 1)])
                if not ok:
                    fails.append([ri, i, round(into, 2), round(z, 1)])
        res['water_tests'] = len(tests); res['water_fails'] = fails
        res['closest_to_water_m'] = max(t[2] for t in tests) if tests else None
        res['sample'] = tests[:6]

    if PART == 'ramps':
        top_z = {'Centre': 350.0}
        for hl in L['hills']: top_z[hl['id']] = 350.0
        res['soldier_ramps'] = {}
        for r in L['ramps']:
            f = r['foot_mid']; dd = r['down_dir']
            a = (f[0] + dd[0] * 2.5, f[1] + dd[1] * 2.5); b = (f[0] - dd[0] * (r['length'] + 3.0), f[1] - dd[1] * (r['length'] + 3.0))
            put(a[0] * 100, a[1] * 100); await frames(5)
            w = await walk([a, b], stop_m=0.5, timeout=8.0)
            w['on_top'] = abs(w['end'][2] - (top_z[r['to']] + 92.15)) < 5
            res['soldier_ramps'][r['id']] = w
        # the shot across lake 2: the soldier 3 m from one shore, the dummy 3 m from the other
        near, far = chord[1]
        dum = min(unreal.GameplayStatics.get_all_actors_of_class(gw, dummy_cls), key=lambda x: (x.get_actor_location() - V(far[0] * 100, far[1] * 100, 0)).length())
        put(near[0] * 100, near[1] * 100); await asyncio.sleep(0.8)
        weapon = pawn.get_editor_property('Weapon')
        hold = asyncio.ensure_future(call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'RightMouseButton'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 5.0}))
        await asyncio.sleep(0.3)
        vs = unreal.WidgetLayoutLibrary.get_viewport_size(gw)
        target = dum.get_actor_location() + V(0, 0, 110.0)
        for i in range(8):
            sp = unreal.GameplayStatics.project_world_to_screen(pc, target, False)
            scr = [q for q in sp if isinstance(q, unreal.Vector2D)][0] if isinstance(sp, tuple) else sp
            cx = scr.x / vs.x * 2.0 - 1.0; cy = 1.0 - scr.y / vs.y * 2.0
            cam.set_editor_property('DebugCursorX', cx, NV); cam.set_editor_property('DebugCursorY', cy, NV)
            await asyncio.sleep(0.4)
        vis = pawn.get_editor_property('Vision')
        enemies = list(vis.get_editor_property('Enemies')); seen = list(vis.get_editor_property('Seen'))
        res['dummy_seen_by_vision'] = seen[enemies.index(dum)] if dum in enemies else 'not in list'
        h0 = dum.get_editor_property('Health'); n0 = weapon.get_editor_property('ShotsFired')
        await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'LeftMouseButton'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 0.05})
        await asyncio.sleep(0.4)
        hm = weapon.get_editor_property('HitMark').get_world_location()
        res['shot_across_lake'] = {'distance_m': round((dum.get_actor_location() - pawn.get_actor_location()).length() / 100, 1), 'shots': weapon.get_editor_property('ShotsFired') - n0,
                                   'dummy_health': [h0, dum.get_editor_property('Health')], 'hit_mark': [round(hm.x), round(hm.y), round(hm.z)]}
        await hold
        cam.set_editor_property('DebugCursorX', 0.0, NV); cam.set_editor_property('DebugCursorY', 0.0, NV)
        # the Hornet: get in with E, then each ramp from 4 m before its foot, W in short pulses until it is on top
        hor = min(unreal.GameplayStatics.get_all_actors_of_class(gw, hornet_cls), key=lambda x: (x.get_actor_location() - V(-14000, -500, 150)).length())
        hl = hor.get_actor_location()
        put(hl.x, hl.y - 220.0); await asyncio.sleep(0.5)
        await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'E'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 0.1})
        await asyncio.sleep(0.6)
        res['hornet_riding'] = pawn.get_attach_parent_actor() is not None
        hz0 = hor.get_actor_location().z
        res['hornet_ground_z'] = round(hz0, 1)
        res['hornet_ramps'] = {}
        for r in L['ramps']:
            f = r['foot_mid']; dd = r['down_dir']
            a = (f[0] + dd[0] * 4.0, f[1] + dd[1] * 4.0)
            hor.set_actor_location_and_rotation(V(a[0] * 100, a[1] * 100, hz0 + 5.0), unreal.Rotator(roll=0.0, pitch=0.0, yaw=math.degrees(math.atan2(-dd[1], -dd[0]))), False, True)
            hor.get_movement_component().stop_movement_immediately()
            await asyncio.sleep(0.5)
            t0 = now(); zmax = -1e9; reached = None
            while now() - t0 < 5.0:
                await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'W'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 0.2})
                z = hor.get_actor_location().z; zmax = max(zmax, z)
                if z >= hz0 + 345.0:
                    reached = round(now() - t0, 2); break
            await asyncio.sleep(0.8)
            e = hor.get_actor_location()
            res['hornet_ramps'][r['id']] = {'reached_top_after_s': reached, 'zmax_above_ground': round(zmax - hz0, 1), 'end_z_above_ground': round(e.z - hz0, 1)}
        # the Hornet into a lake: 8 m from lake 2's shore, straight at the water for 3 s
        near = chord[1][0]
        c = (sum(p[0] for p in lake) / len(lake), sum(p[1] for p in lake) / len(lake))
        dx, dy = c[0] - near[0], c[1] - near[1]; dl = math.hypot(dx, dy)
        st = (near[0] - dx / dl * 5.0, near[1] - dy / dl * 5.0)
        hor.set_actor_location_and_rotation(V(st[0] * 100, st[1] * 100, hz0 + 5.0), unreal.Rotator(roll=0.0, pitch=0.0, yaw=math.degrees(math.atan2(dy, dx))), False, True)
        await asyncio.sleep(0.5)
        await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'W'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 3.0})
        await asyncio.sleep(0.8)
        e = hor.get_actor_location()
        res['hornet_into_lake'] = {'end_on_land': on_land((e.x / 100, e.y / 100)), 'end_z_above_ground': round(e.z - hz0, 1), 'moved_m': round(math.hypot(e.x / 100 - st[0], e.y / 100 - st[1]), 1),
                                   'obj_type': str(hor.get_component_by_class(unreal.CapsuleComponent).get_collision_object_type())}
except Exception:
    res['error'] = traceback.format_exc()[-1800:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            pass
    for a in tmp:
        try:
            eas.destroy_actor(a)
        except Exception:
            pass
    json.dump(res, open(DOCS + 'play_%s.json' % PART, 'w'), indent=1, default=str)
RESULT = res
