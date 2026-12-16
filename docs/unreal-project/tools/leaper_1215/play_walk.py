# Leaper, Part 2 in Play, no captures: the walk measured. BP_Leaper takes MoveY / TurnInput from outside
# (bExternalInput) and measures every frame how far each planted foot's tip is from the spot it was put down on
# (bMeasureSlide, MaxSlideCm, read and reset at each sample). Runs: flat walk, a speed sweep, turning on the spot,
# walking while turning, backward, then the test lane north (curb, rubble, 45 cm step, 1 m ledge, 20 degree slope,
# 130 cm block) and back south. Blade angles are sampled for the blade-to-leg gap.
import unreal, json, math, traceback, datetime
DOCS = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/docs/tools/leaper_1215/'
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
PS = unreal.RelativeTransformSpace.RTS_PARENT_BONE_SPACE
CS = unreal.RelativeTransformSpace.RTS_COMPONENT
LEGS = ['fl', 'fr', 'rl', 'rr']
res = {'start': datetime.datetime.now().strftime('%H:%M:%S')}
started = False
def qmul(a, b):
    ax, ay, az, aw = a; bx, by, bz, bw = b
    return (aw * bx + ax * bw + ay * bz - az * by, aw * by - ax * bz + ay * bw + az * bx,
            aw * bz + ax * by - ay * bx + az * bw, aw * bw - ax * bx - ay * by - az * bz)
def qinv(a): return (-a[0], -a[1], -a[2], a[3])
def tq(t):
    q = t.rotation; return (q.x, q.y, q.z, q.w)
skel = unreal.load_asset('/Game/Shamble/Vehicles/Soviets/Leaper/SK_Leaper_Skeleton')
ref = unreal.AnimPoseExtensions.get_reference_pose(skel)
REST_LOCAL = {}
for l in LEGS:
    for part in ('yaw', 'upper', 'lower'):
        b = 'leg_%s_%s' % (l, part)
        REST_LOCAL[b] = tq(unreal.AnimPoseExtensions.get_bone_pose(ref, b, unreal.AnimPoseSpaces.LOCAL))

async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)

try:
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    lp = [a for a in unreal.GameplayStatics.get_all_actors_of_class(w, unreal.load_class(None, '/Game/Shamble/Vehicles/Soviets/Leaper/BP_Leaper.BP_Leaper_C'))][0]
    mesh = lp.get_editor_property('Mesh')
    await ticks(10)
    lp.set_editor_property('bExternalInput', True, N)
    lp.set_editor_property('bMeasureSlide', True, N)

    def hinge(bone):   # Blender's convention (Unreal reads the opposite sign): + is blade out / upper up / yaw left
        d = qmul(qinv(REST_LOCAL[bone]), tq(mesh.get_socket_transform(bone, PS)))
        if d[3] < 0: d = tuple(-c for c in d)
        return -2 * math.degrees(math.atan2(d[0], d[3]))
    def put(x, y, yaw):
        lp.set_editor_property('MoveY', 0.0, N); lp.set_editor_property('TurnInput', 0.0, N)
        lp.set_actor_location_and_rotation(V(x, y, 0.0), unreal.Rotator(roll=0.0, pitch=0.0, yaw=yaw), False, True)
        lp.call_method('PlantFeet')
    async def run(tag, move, turn, dur, until=None, steady=1.2):
        lp.set_editor_property('MoveY', float(move), N); lp.set_editor_property('TurnInput', float(turn), N)
        lp.set_editor_property('MaxSlideCm', 0.0, N)
        t0 = unreal.GameplayStatics.get_time_seconds(w)
        f0 = unreal.GameplayStatics.get_real_time_seconds(w)
        rows = []
        blocked_since = None
        while True:
            await asyncio.sleep(0.02)
            t = unreal.GameplayStatics.get_time_seconds(w) - t0
            slide = lp.get_editor_property('MaxSlideCm'); lp.set_editor_property('MaxSlideCm', 0.0, N)
            l = lp.get_actor_location()
            rows.append([round(t, 3), round(l.x, 1), round(l.y, 1), round(l.z, 1), round(lp.get_actor_rotation().yaw, 2), round(lp.get_editor_property('SpeedNow'), 1),
                         lp.get_editor_property('StepPair'), round(lp.get_editor_property('StepT'), 2), int(lp.get_editor_property('bBlocked')), round(slide, 2),
                         round(lp.get_editor_property('BodyPitchOut'), 2), round(lp.get_editor_property('BodyRollOut'), 2), round(lp.get_editor_property('BodyZOut'), 2),
                         lp.get_editor_property('StepsTaken')] + [round(hinge('leg_%s_lower' % g), 2) for g in LEGS] + [round(hinge('leg_%s_upper' % g), 2) for g in LEGS] + [round(hinge('leg_%s_yaw' % g), 2) for g in LEGS])
            if until is not None and until(rows):
                break
            if t > dur:
                break
        lp.set_editor_property('MoveY', 0.0, N); lp.set_editor_property('TurnInput', 0.0, N)
        st = [r for r in rows if r[0] >= steady]
        dist = math.hypot(st[-1][1] - st[0][1], st[-1][2] - st[0][2]) if len(st) > 1 else 0.0
        summ = {'samples': len(rows), 'time_s': rows[-1][0], 'max_slide_cm': max(r[9] for r in rows), 'max_slide_steady_cm': max([r[9] for r in st] or [0.0]),
                'mean_speed_steady_cms': round(dist / max(st[-1][0] - st[0][0], 0.001), 1) if len(st) > 1 else 0.0, 'steps': rows[-1][13] ,
                'blade_min_max': [min(r[14 + i] for r in rows) for i in range(4)] + [max(r[14 + i] for r in rows) for i in range(4)],
                'upper_min_max': [min(r[18 + i] for r in rows) for i in range(4)] + [max(r[18 + i] for r in rows) for i in range(4)],
                'yaw_min_max': [min(r[22 + i] for r in rows) for i in range(4)] + [max(r[22 + i] for r in rows) for i in range(4)],
                'pitch_min_max': [min(r[10] for r in rows), max(r[10] for r in rows)], 'roll_min_max': [min(r[11] for r in rows), max(r[11] for r in rows)],
                'end': rows[-1][1:5], 'blocked_end': rows[-1][8]}
        res['run_' + tag] = summ
        res['rows_' + tag] = rows
        return rows

    res['columns'] = ['t', 'x', 'y', 'z', 'yaw', 'speed', 'pair', 'stepT', 'blocked', 'slide', 'pitch', 'roll', 'bodyZ', 'steps',
                      'blade_fl', 'blade_fr', 'blade_rl', 'blade_rr', 'upper_fl', 'upper_fr', 'upper_rl', 'upper_rr', 'yaw_fl', 'yaw_fr', 'yaw_rl', 'yaw_rr']
    if not globals().get('LANE_ONLY', False):
        # 1 flat walk at 6 m/s in the open ground east of the lane, then stop and settle
        put(3200, 3600, 90.0); await ticks(10)
        await run('flat_600', 1, 0, 5.0)
        await run('settle', 0, 0, 1.5, steady=0.0)
        # 2 speed sweep, flat
        for v in (450, 600, 700, 800):
            lp.set_editor_property('WalkSpeedCmS', float(v), N)
            put(3200, 3600, 90.0); await ticks(10)
            await run('sweep_%d' % v, 1, 0, 4.0, until=lambda rows: rows[-1][2] > 7300)
        lp.set_editor_property('WalkSpeedCmS', 600.0, N)
        # 3 turning on the spot, 60 deg/s, both ways
        put(3200, 5500, 90.0); await ticks(10)
        await run('turn_right', 0, 1, 4.0, steady=1.0)
        await run('turn_left', 0, -1, 3.0, steady=1.0)
        # 4 walking while turning (6 m/s, 60 deg/s: a circle of 5.7 m radius), then backward
        put(3200, 5000, 90.0); await ticks(10)
        await run('walk_turn', 1, 1, 4.0)
        put(3200, 6500, 90.0); await ticks(10)
        await run('back_300', -1, 0, 3.0)
    # 5 the lane, both ways, at 6 and at 4 m/s: north from y 3800 until the 130 cm block stops it (or 14 s); then turned
    #   round exactly (yaw -90, feet planted again) and south over the slope (up), the ledge (down 1 m), the step,
    #   the rubble and the curb, out of the lane
    def stopped(rows):
        return len(rows) > 60 and all(r[8] == 1 for r in rows[-40:])
    for v in globals().get('LANE_SPEEDS', (600, 400)):
        lp.set_editor_property('WalkSpeedCmS', float(v), N)
        put(1200, 3800, 90.0); await ticks(10)
        await run('lane_north_%d' % v, 1, 0, 14.0, until=stopped, steady=0.0)
        l = lp.get_actor_location()
        put(l.x, l.y, -90.0); await ticks(10)
        await run('lane_south_%d' % v, 1, 0, 14.0, until=lambda rows: rows[-1][2] < 3700, steady=0.0)
    lp.set_editor_property('WalkSpeedCmS', 600.0, N)
    # 6 per obstacle: the largest slide while any foot can be on it (the Leaper's middle within 300 cm of it)
    SECT = {'curb': (4400, 4430), 'rubble': (4686, 5350), 'step_45': (5800, 6200), 'ledge_100': (6700, 7100), 'slope_20': (7100, 7375), 'block_130': (7700, 7900)}
    for tag in [k[5:] for k in list(res.keys()) if k.startswith('rows_lane_')]:
        rows = res['rows_' + tag]
        res['sections_' + tag] = {n: max([r[9] for r in rows if a0 - 300 <= r[2] <= a1 + 300] or [None], key=lambda x: -1 if x is None else x) for n, (a0, a1) in SECT.items()}
    # 7 the turret sign after the fix: + should turn the gun right (toward +Y of the mesh)
    lp.set_editor_property('TurretYawDeg', 30.0, N); await ticks(4)
    f = mesh.get_socket_transform('gun_pitch', CS).rotation
    q = (f.x, f.y, f.z, f.w); p = qmul(qmul(q, (0.0, -1.0, 0.0, 0.0)), qinv(q))
    res['turret_plus30_gun_forward'] = [round(c, 3) for c in p[:3]]
    lp.set_editor_property('TurretYawDeg', 0.0, N)
except Exception:
    res['error'] = traceback.format_exc()[-2000:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(DOCS + globals().get('OUT_NAME', 'walk_results.json'), 'w'), indent=0, default=str)
RESULT = {k: v for k, v in res.items() if not k.startswith('rows_')}
