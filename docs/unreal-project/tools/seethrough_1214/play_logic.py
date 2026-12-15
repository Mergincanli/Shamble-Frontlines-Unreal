# Play test of BP_SeeThrough without captures: drops, hides, turns, stairs.
import unreal, json, traceback, datetime
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/SeeThrough_1214/'
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
res = {'start': datetime.datetime.now().strftime('%H:%M:%S')}
started = False

async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)

try:
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    cam = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera').generated_class())[0]
    cam.set_editor_property('bDebugCursorOverride', True, N)
    cam.set_editor_property('DebugCursorX', 0.0, N); cam.set_editor_property('DebugCursorY', 0.0, N)
    st = [a for a in unreal.GameplayStatics.get_all_actors_of_class(w, unreal.load_asset('/Game/Shamble/Core/SeeThrough/BP_SeeThrough').generated_class())][0]
    mpc = unreal.load_asset('/Game/Shamble/Core/SeeThrough/MPC_SeeThrough')
    await ticks(10)
    pieces = list(st.get_editor_property('Pieces'))
    res['n_pieces'] = len(pieces)
    res['house_box'] = [[round(v) for v in st.get_editor_property('HMin')[0].to_tuple()], [round(v) for v in st.get_editor_property('HMax')[0].to_tuple()], st.get_editor_property('HCut')[0]]
    kinds = list(st.get_editor_property('PKind')); floors = list(st.get_editor_property('PFloor'))
    res['kinds_floors'] = {}
    for k, f in zip(kinds, floors):
        res['kinds_floors']['k%d_f%d' % (k, f)] = res['kinds_floors'].get('k%d_f%d' % (k, f), 0) + 1

    def state(tag):
        drops = list(st.get_editor_property('PDrop')); hid = list(st.get_editor_property('PHidden'))
        dropped = sorted(p.get_actor_label()[:4] + '_' + p.get_actor_label().split('SM_Kit_')[-1] for p, d in zip(pieces, drops) if d > 0.99)
        res[tag] = {'house': st.get_editor_property('CurHouse'), 'floor': st.get_editor_property('CurFloor'),
                    'n_dropped': len(dropped), 'dropped': dropped, 'n_hidden': sum(1 for h in hid if h),
                    'circle_on': unreal.MaterialLibrary.get_scalar_parameter_value(w, mpc, 'CircleOn'),
                    'cam_yaw': round(unreal.GameplayStatics.get_player_camera_manager(w, 0).get_camera_rotation().yaw, 1)}
        return res[tag]

    def place(x, y, floor_z):
        pawn.set_actor_location(V(x, y, floor_z + 92.15), False, True)

    # 1 outside, default camera
    place(4300, 6600, 0); await ticks(10); cam.call_method('ResetTurn'); cam.call_method('Snap'); await ticks(20)
    state('outside')
    # 2 inside, ground floor, default camera
    place(5240, 5760, 1); await ticks(25)
    state('inside_ground_turn0')
    # the cut on one dropped piece, as the shader gets it
    drops = list(st.get_editor_property('PDrop'))
    i = [k for k, d in enumerate(drops) if d > 0.99]
    if i:
        m = st.get_editor_property('PMesh')[i[0]]
        res['cpd_example'] = (pieces[i[0]].get_actor_label(), [round(v, 1) for v in m.get_editor_property('custom_primitive_data').get_editor_property('data')])
    # 3 drop timing: back outside, then in again, sample one front wall's drop
    place(4300, 6600, 0); await ticks(20)
    j = [k for k, p in enumerate(pieces) if p.get_actor_label().startswith('B011')][0]
    place(5240, 5760, 1)
    t0 = unreal.GameplayStatics.get_time_seconds(w); tr = []
    for _ in range(25):
        await asyncio.sleep(0.01)
        tr.append((round(unreal.GameplayStatics.get_time_seconds(w) - t0, 3), round(list(st.get_editor_property('PDrop'))[j], 2)))
    res['drop_B011'] = tr
    # 4 camera turned 180 degrees: the other two sides drop
    start = -0.27
    cam.set_editor_property('bTurnHeld', False, N); cam.set_editor_property('DebugCursorX', start, N); await ticks(3)
    cam.set_editor_property('bTurnHeld', True, N); await ticks(3)
    x = start; target = start + 0.0303 * 18.0
    while x < target - 1e-6:
        x = min(target, x + 0.03); cam.set_editor_property('DebugCursorX', x, N); await ticks(3)
    cam.set_editor_property('bTurnHeld', False, N); await ticks(2)
    cam.set_editor_property('DebugCursorX', 0.0, N); await ticks(40)
    state('inside_ground_turn180')
    cam.call_method('ResetTurn'); cam.call_method('Snap'); await ticks(30)
    # 5 the stairs: feet on each step (house-local x 834 + 29k - 14.5), floor switch
    hb_z = 1.0
    stairs = []
    for k in list(range(1, 15)) + list(range(14, 0, -1)):
        place(4600 + 834 + 29 * k - 14.5, 6200 - 640, hb_z + 25 * k)
        await ticks(4)
        stairs.append((k, 25 * k, st.get_editor_property('CurFloor')))
    res['stairs'] = stairs
    # 6 walking up the stairs for real: start at the foot, hold W with the camera turned to face +x
    place(4600 + 760, 6200 - 640, hb_z); await ticks(10)
    res['walk_start'] = [round(v, 1) for v in pawn.get_actor_location().to_tuple()]
    # turn the camera to yaw 0 (W = +x): +64 degrees
    cam.set_editor_property('bTurnHeld', False, N); cam.set_editor_property('DebugCursorX', -0.1, N); await ticks(3)
    cam.set_editor_property('bTurnHeld', True, N); await ticks(3)
    x = -0.1; target = -0.1 + 0.0303 * 6.4
    while x < target - 1e-6:
        x = min(target, x + 0.03); cam.set_editor_property('DebugCursorX', x, N); await ticks(3)
    cam.set_editor_property('bTurnHeld', False, N); await ticks(2); cam.set_editor_property('DebugCursorX', 0.0, N); await ticks(30)
    res['walk_cam_yaw'] = round(unreal.GameplayStatics.get_player_camera_manager(w, 0).get_camera_rotation().yaw, 1)
    t = asyncio.ensure_future(call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'W'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 1.6}))
    walk = []
    while not t.done():
        await asyncio.sleep(0.05)
        l = pawn.get_actor_location(); walk.append((round(l.x - 4600, 1), round(l.z - 92.15 - hb_z, 1), st.get_editor_property('CurFloor')))
    await t
    res['walk'] = walk[::3] + walk[-2:]
    state('after_walk')
except Exception:
    res['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(ROOT + 'logic_results.json', 'w'), indent=1, default=str)
RESULT = res
