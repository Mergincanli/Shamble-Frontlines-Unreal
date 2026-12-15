# Play test of BPC_Vision in Lvl_Design_01. Runs in the editor's Python tool (top-level await, call_tool given).
# No captures. Writes rule_results.json next to this file.
import unreal, json, math, time, traceback, datetime

OUT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Vision_1214/rule_results.json'
V = unreal.Vector
res = {'start': datetime.datetime.now().strftime('%H:%M:%S')}
started = False

def gw():
    return unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()

async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)

try:
    lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
    res['window_before'] = (lps.get_editor_property('new_window_width'), lps.get_editor_property('new_window_height'))
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = gw()
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    vcls = unreal.load_asset('/Game/Shamble/Core/Vision/BPC_Vision').generated_class()
    ccls = unreal.load_asset('/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera').generated_class()
    vc = pawn.get_components_by_class(vcls)[0]
    cam = pawn.get_components_by_class(ccls)[0]
    N = unreal.PropertyAccessChangeNotifyMode.NEVER
    cam.set_editor_property('bDebugCursorOverride', True, N)
    cam.set_editor_property('DebugCursorX', 0.0, N)
    cam.set_editor_property('DebugCursorY', 0.0, N)
    await ticks(10)
    enemies = list(vc.get_editor_property('Enemies'))
    names = [e.get_actor_label() if hasattr(e, 'get_actor_label') else e.get_name() for e in enemies]
    res['enemies'] = names
    res['ignore_n'] = len(vc.get_editor_property('IgnoreActors'))
    res['ignore'] = [a.get_name() for a in vc.get_editor_property('IgnoreActors')]
    res['seen_start'] = list(vc.get_editor_property('Seen'))
    def hid(e):
        try:
            return bool(e.is_hidden())
        except Exception:
            return bool(e.get_editor_property('hidden'))
    res['hidden_start'] = [hid(e) for e in enemies]

    def tgt(label):
        for e in enemies:
            if e.get_actor_label() == label:
                return e
        # in PIE the label may be absent: match by name fragment
        for e in enemies:
            if label in e.get_name():
                return e
        return None

    def can(eye, yaw, target):
        r = vc.call_method('CanSee', (eye, float(yaw), target))
        return bool(r[0] if isinstance(r, tuple) else r)

    def yaw_to(eye, p):
        return math.degrees(math.atan2(p.y - eye.y, p.x - eye.x))

    def both(eye, target, yaw=None):
        loc = target.get_actor_location()
        y = yaw_to(eye, loc) if yaw is None else yaw
        out = {}
        for hc in (False, True):
            vc.set_editor_property('HeightCounts', hc, unreal.PropertyAccessChangeNotifyMode.NEVER)
            out['on' if hc else 'off'] = can(eye, y, target)
        vc.set_editor_property('HeightCounts', False, unreal.PropertyAccessChangeNotifyMode.NEVER)
        return out

    E = 165.0
    cases = {}
    # 1 corner: eye path along y = 5000, find the first x where he is seen (1 cm steps)
    corner = tgt('Vision_Corner')
    first = {}
    for hc in (False, True):
        vc.set_editor_property('HeightCounts', hc, unreal.PropertyAccessChangeNotifyMode.NEVER)
        f = None
        for x10 in range(55000, 61000, 10):
            x = x10 / 10.0
            eye = V(x, 5000, E)
            if can(eye, 90.0, corner):
                f = x
                break
        first['on' if hc else 'off'] = f
    vc.set_editor_property('HeightCounts', False, unreal.PropertyAccessChangeNotifyMode.NEVER)
    cases['corner_first_seen_x'] = first
    cases['corner_points'] = {str(x): both(V(x, 5000, E), corner, 90.0) for x in (5600, 5700, 5800, 5850, 5900, 6000)}
    # 2 window
    win = tgt('Vision_Window')
    cases['window'] = {
        'straight_6m (4000,5560)': both(V(4000, 5560, E), win),
        'straight_22m (2500,5560)': both(V(2500, 5560, E), win),
        'oblique (4000,5000)': both(V(4000, 5000, E), win),
        'oblique (4000,5200)': both(V(4000, 5200, E), win),
    }
    # 3 low wall (100 cm), dummy 60 cm behind
    lw = tgt('Vision_LowWall')
    cases['low_wall'] = {
        '6.6m (2600,900)': both(V(2600, 900, E), lw),
        '2.1m (2600,1350)': both(V(2600, 1350, E), lw),
        'oblique 5m (2100,1100)': both(V(2100, 1100, E), lw),
    }
    # 4 roof: dummy on House B's deck at 1281, 380 cm behind the south facade, 400 cm from the west one
    roof = tgt('Vision_Roof')
    cases['roof'] = {f'street y={y}': both(V(5000, y, E), roof) for y in (4600, 4000, 3000, 2000, 1000, 0)}
    # first distance at which the strict rule (on) sees him
    vc.set_editor_property('HeightCounts', True, unreal.PropertyAccessChangeNotifyMode.NEVER)
    fs = None
    for y in range(4600, -4000, -50):
        if can(V(5000, y, E), 90.0, roof):
            fs = y
            break
    vc.set_editor_property('HeightCounts', False, unreal.PropertyAccessChangeNotifyMode.NEVER)
    cases['roof_on_first_seen_y'] = fs
    # 5 balcony B057, storey 2, deck at 351
    bal = tgt('Vision_Balcony')
    cases['balcony'] = {f'street y={y}': both(V(5240, y, E), bal) for y in (5000, 4500, 4000, 3000, 2000)}
    vc.set_editor_property('HeightCounts', True, unreal.PropertyAccessChangeNotifyMode.NEVER)
    fs = None
    for y in range(5200, -3000, -25):
        if can(V(5240, y, E), 90.0, bal):
            fs = y
            break
    vc.set_editor_property('HeightCounts', False, unreal.PropertyAccessChangeNotifyMode.NEVER)
    cases['balcony_on_first_seen_y'] = fs
    # 6 behind the back, in the open: Target_Near_8m from the Player Start spot
    near = tgt('Target_Near_8m')
    eye0 = V(0, 0, E)
    cases['back'] = {'facing it (yaw 18)': both(eye0, near, 18.2), 'back to it (yaw 198)': both(eye0, near, 198.2),
                     'side (yaw 108)': both(eye0, near, 108.2), 'side (yaw 118)': both(eye0, near, 118.2)}
    # cone edge: sweep yaw away from the dummy until he is hidden
    edge = None
    for d10 in range(800, 1100):
        d = d10 / 10.0
        if not can(eye0, 18.2 + d, near):
            edge = d
            break
    cases['cone_edge_deg_from_dummy'] = edge
    res['cases'] = cases
    res['ignore_n_after_cases'] = len(vc.get_editor_property('IgnoreActors'))

    # Live loop: put the soldier at the viewer spots and read what the component decided and what is drawn
    def place(x, y, z=0.0):
        pawn.set_actor_location(V(x, y, z + 92.15), False, True)

    live = {}
    idx = {e.get_actor_label(): i for i, e in enumerate(enemies)}
    for label, (x, y, z) in {'Vision_Window': (4000, 5560, 0), 'Vision_LowWall': (2600, 900, 0), 'Vision_Roof': (5000, 4600, 0),
                             'Vision_Balcony': (5240, 4500, 0), 'Vision_Corner': (5600, 5000, 0)}.items():
        place(x, y, z)
        await ticks(15)
        i = idx[label]
        e = enemies[i]
        live[label] = {'pawn': [round(v, 1) for v in pawn.get_actor_location().to_tuple()], 'look_yaw': round(vc.get_editor_property('LookYaw'), 1),
                       'seen': list(vc.get_editor_property('Seen'))[i], 'alpha': round(list(vc.get_editor_property('Alphas'))[i], 3),
                       'hidden': hid(e)}
    # corner, stepping out slowly in 10 cm steps
    steps = []
    i = idx['Vision_Corner']
    for x in range(5700, 5960, 10):
        place(x, 5000)
        await ticks(4)
        steps.append((x, round(pawn.get_actor_location().x, 1), list(vc.get_editor_property('Seen'))[i], round(list(vc.get_editor_property('Alphas'))[i], 2), hid(enemies[i])))
    live['corner_steps'] = steps
    # fade timing: from seen (x=5950) to hidden (x=5600) and back, alpha each tick against game time
    place(5950, 5000)
    await ticks(15)
    t0 = unreal.GameplayStatics.get_time_seconds(w)
    place(5600, 5000)
    trace = []
    for _ in range(40):
        await asyncio.sleep(0.005)
        trace.append((round(unreal.GameplayStatics.get_time_seconds(w) - t0, 4), round(list(vc.get_editor_property('Alphas'))[i], 3), hid(enemies[i])))
    live['fade_out'] = trace
    t0 = unreal.GameplayStatics.get_time_seconds(w)
    place(5950, 5000)
    trace = []
    for _ in range(40):
        await asyncio.sleep(0.005)
        trace.append((round(unreal.GameplayStatics.get_time_seconds(w) - t0, 4), round(list(vc.get_editor_property('Alphas'))[i], 3), hid(enemies[i])))
    live['fade_in'] = trace
    # facing: cursor below him makes him face the camera; read the look yaw and the near dummy
    place(0, 0)
    await ticks(15)
    j = idx['Target_Near_8m']
    live['start_spot_cursor_centre'] = {'look_yaw': round(vc.get_editor_property('LookYaw'), 1), 'seen': list(vc.get_editor_property('Seen'))[j], 'hidden': hid(enemies[j])}
    cam.set_editor_property('DebugCursorY', -0.95, N)
    await ticks(20)
    live['start_spot_cursor_below'] = {'look_yaw': round(vc.get_editor_property('LookYaw'), 1), 'seen': list(vc.get_editor_property('Seen'))[j], 'hidden': hid(enemies[j])}
    cam.set_editor_property('DebugCursorY', 0.0, N)
    await ticks(10)
    # V key toggles the debug view
    before = vc.get_editor_property('bDebugView')
    k = await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'V'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 0.05})
    await ticks(5)
    live['v_key'] = {'before': before, 'after': vc.get_editor_property('bDebugView'), 'tool': str(k)[:300]}
    k = await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'V'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 0.05})
    await ticks(5)
    live['v_key_again'] = vc.get_editor_property('bDebugView')
    res['live'] = live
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
        lps.set_editor_property('new_window_width', res['window_before'][0])
        lps.set_editor_property('new_window_height', res['window_before'][1])
    except Exception:
        pass
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(OUT, 'w'), indent=1, default=str)
RESULT = res
