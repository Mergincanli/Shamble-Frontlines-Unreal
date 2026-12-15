# Part 3 captures from the default game camera (6): outside behind House B, ground floor at turn 0 and 180,
# halfway up the stairs, first floor at window B045, and the circle alone (FaceMargin 2 on the PIE actor: nothing drops).
# Window notches: measured by traces through each dropped window wall between sill and cut, marked with yellow debug boxes.
import unreal, json, os, math, traceback, datetime
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/SeeThrough_1214/'
CAP = ROOT + 'captures/'
os.makedirs(CAP, exist_ok=True)
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
HB = V(4600, 6200, 1)
res = {'start': datetime.datetime.now().strftime('%H:%M:%S'), 'captures': [], 'notches': {}, 'turns': {}}
started = False
lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
win_before = (lps.get_editor_property('new_window_width'), lps.get_editor_property('new_window_height'))

async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)

try:
    lps.set_editor_property('new_window_width', 1920); lps.set_editor_property('new_window_height', 1080)
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    pcm = unreal.GameplayStatics.get_player_camera_manager(w, 0)
    cam = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera').generated_class())[0]
    cam.set_editor_property('bDebugCursorOverride', True, N)
    cam.set_editor_property('DebugCursorX', 0.0, N); cam.set_editor_property('DebugCursorY', 0.0, N)
    st = unreal.GameplayStatics.get_all_actors_of_class(w, unreal.load_asset('/Game/Shamble/Core/SeeThrough/BP_SeeThrough').generated_class())[0]
    mpc = unreal.load_asset('/Game/Shamble/Core/SeeThrough/MPC_SeeThrough')
    pieces = list(st.get_editor_property('Pieces'))

    def place(lx, ly, lz):
        pawn.set_actor_location(V(HB.x + lx, HB.y + ly, HB.z + lz + 92.15), False, True)

    async def settle():
        last = None; still = 0
        for _ in range(150):
            await asyncio.sleep(0.02)
            p = pcm.get_camera_location()
            if last is not None and (p - last).length() < 0.05:
                still += 1
                if still >= 10: break
            else:
                still = 0
            last = p
        await asyncio.sleep(0.6)

    async def turn(deg):
        start = -0.27
        cam.set_editor_property('bTurnHeld', False, N); cam.set_editor_property('DebugCursorX', start, N); await ticks(3)
        cam.set_editor_property('bTurnHeld', True, N); await ticks(3)
        x = start; target = start + 0.0303 * deg / 10.0
        while x < target - 1e-6:
            x = min(target, x + 0.03); cam.set_editor_property('DebugCursorX', x, N); await ticks(3)
        cam.set_editor_property('bTurnHeld', False, N); await ticks(2)
        cam.set_editor_property('DebugCursorX', 0.0, N)

    def dropped():
        return sorted(p.get_actor_label()[:4] + '_' + p.get_actor_label().split('SM_Kit_')[-1] for p, d in zip(pieces, st.get_editor_property('PDrop')) if d > 0.99)

    def notches(tag):
        unreal.SystemLibrary.flush_persistent_debug_lines(w)
        floor = st.get_editor_property('CurFloor'); cut = st.get_editor_property('CutHeightCm')
        out = []
        for p, d in zip(pieces, st.get_editor_property('PDrop')):
            lab = p.get_actor_label()
            if d < 0.99 or 'Window' not in lab or 'CutCorner' in lab:
                continue
            o = p.get_actor_location(); yaw = math.radians(p.get_actor_rotation().yaw)
            dx = V(math.cos(yaw), math.sin(yaw), 0); n = V(-math.sin(yaw), math.cos(yaw), 0)
            z = HB.z + floor * 350.0 + cut - 15.0
            open_x = []
            for k in range(0, 81):
                x = k * 5.0
                a = V(o.x, o.y, z) + dx * x + n * 40.0; b = V(o.x, o.y, z) + dx * x - n * 80.0
                hit = unreal.SystemLibrary.line_trace_single(w, a, b, unreal.TraceTypeQuery.TRACE_TYPE_QUERY1, True, [pawn], unreal.DrawDebugTrace.NONE, True)
                if hit is None or not hit.to_tuple()[0]:
                    open_x.append(x)
            if open_x:
                x0, x1 = min(open_x), max(open_x)
                c = V(o.x, o.y, z) + dx * ((x0 + x1) / 2.0) - n * 20.0
                unreal.SystemLibrary.draw_debug_box(w, c, V((x1 - x0) / 2.0 + 5.0, 30.0, 15.0), unreal.LinearColor(1.0, 0.85, 0.0, 1.0), p.get_actor_rotation(), 60.0, 4.0)
                out.append((lab[:4] + '_' + lab.split('SM_Kit_')[-1], x0, x1, x1 - x0 + 5.0))
            else:
                out.append((lab[:4] + '_' + lab.split('SM_Kit_')[-1], 'no opening at', round(z - HB.z - floor * 350.0)))
        res['notches'][tag] = out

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
        l = pcm.get_camera_location(); r = pcm.get_camera_rotation()
        res['captures'].append((name, os.path.exists(p), datetime.datetime.now().strftime('%H:%M:%S'), round(r.yaw, 1), st.get_editor_property('CurHouse'), st.get_editor_property('CurFloor'),
                                unreal.MaterialLibrary.get_scalar_parameter_value(w, mpc, 'CircleOn'), dropped()))

    # 1 outside, behind House B (the house between the camera and him)
    place(800, -1250, 0); await ticks(5); cam.call_method('ResetTurn'); cam.call_method('Snap'); await settle()
    unreal.SystemLibrary.execute_console_command(w, 'r.Streaming.FullyLoadUsedTextures'); await asyncio.sleep(2.0)
    res['outside_feet'] = [round(v, 1) for v in pawn.get_actor_location().to_tuple()]
    await shot('c1_outside_behind_house')
    # 2 ground floor, default turn; four 90-degree turns with flicker count, captures at turn 0 and 180
    place(640, -440, 0); await ticks(5); cam.call_method('ResetTurn'); cam.call_method('Snap'); await settle()
    notches('ground_turn0'); await ticks(3)
    await shot('c2_ground_turn0')
    unreal.SystemLibrary.flush_persistent_debug_lines(w)
    flips = [0] * len(pieces); prev = list(st.get_editor_property('PWant'))
    for k in range(4):
        t = asyncio.ensure_future(turn(90))
        while not t.done():
            await asyncio.sleep(0.02)
            cur = list(st.get_editor_property('PWant'))
            for i in range(len(cur)):
                if cur[i] != prev[i]: flips[i] += 1
            prev = cur
        await t
        await settle()
        res['turns']['turn_%d' % (90 * (k + 1))] = (round(pcm.get_camera_rotation().yaw, 1), dropped())
        if k == 1:
            notches('ground_turn180'); await ticks(3)
            await shot('c3_ground_turn180')
            unreal.SystemLibrary.flush_persistent_debug_lines(w)
    res['flips_max_per_piece_in_360'] = max(flips); res['pieces_flipping_more_than_2'] = [pieces[i].get_actor_label()[:4] for i, f in enumerate(flips) if f > 2]
    # 4 halfway up the stairs (step 7, 175 cm)
    cam.call_method('ResetTurn'); cam.call_method('Snap')
    place(834 + 29 * 7 - 14.5, -640, 175); await ticks(5); await settle()
    res['stairs_feet_local_z'] = round(pawn.get_actor_location().z - 92.15 - HB.z, 1)
    await shot('c4_stairs_halfway')
    # 5 first floor, at the open window B045 (front wall, x 840..1240)
    place(1040, -110, 350); await ticks(5); await settle()
    notches('first_floor'); await ticks(3)
    await shot('c5_first_floor_window')
    unreal.SystemLibrary.flush_persistent_debug_lines(w)
    # 6 the circle alone: FaceMargin 2 on the PIE actor, so no wall drops; ground floor, default turn
    st.set_editor_property('FaceMargin', 2.0, N)
    place(640, -440, 0); await ticks(5); await settle(); await asyncio.sleep(0.4)
    await shot('c6_circle_only_ground')
except Exception:
    res['error'] = traceback.format_exc()[-1500:]
finally:
    try:
        unreal.SystemLibrary.flush_persistent_debug_lines(w)
    except Exception:
        pass
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    lps.set_editor_property('new_window_width', win_before[0]); lps.set_editor_property('new_window_height', win_before[1])
    res['window_restored'] = (lps.get_editor_property('new_window_width'), lps.get_editor_property('new_window_height'))
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(ROOT + 'captures_results.json', 'w'), indent=1, default=str)
RESULT = res
