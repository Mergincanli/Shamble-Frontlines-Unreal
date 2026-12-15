# Part 4 check: inner walls drop only for his room and only when they face the camera. Two captures (c7 East room, c8 West room).
import unreal, json, os, traceback, datetime
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/SeeThrough_1214/'
CAP = ROOT + 'captures/'
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
HB = V(4600, 6200, 1)
res = {'start': datetime.datetime.now().strftime('%H:%M:%S'), 'captures': []}
started = False
lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
win_before = (lps.get_editor_property('new_window_width'), lps.get_editor_property('new_window_height'))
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
    pieces = list(st.get_editor_property('Pieces'))
    res['n_pieces'] = len(pieces)
    res['inner'] = [(p.get_actor_label(), k, f) for p, k, f in zip(pieces, st.get_editor_property('PKind'), st.get_editor_property('PFloor')) if k == 4]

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

    def state(tag):
        d = {p.get_actor_label(): round(x, 2) for p, x in zip(pieces, st.get_editor_property('PDrop')) if p.get_actor_label().startswith('TEST_')}
        res[tag] = {'room': st.get_editor_property('CurRoom'), 'house': st.get_editor_property('CurHouse'), 'inner_drop': d,
                    'outer_dropped': sum(1 for p, x in zip(pieces, st.get_editor_property('PDrop')) if x > 0.99 and not p.get_actor_label().startswith('TEST_'))}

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
        res['captures'].append((name, os.path.exists(p), datetime.datetime.now().strftime('%H:%M:%S')))

    pawn.set_actor_location(V(HB.x + 960, HB.y - 200, HB.z + 92.15), False, True)
    await asyncio.sleep(0.1); cam.call_method('ResetTurn'); cam.call_method('Snap'); await settle()
    state('east')
    await shot('c7_rooms_east')
    pawn.set_actor_location(V(HB.x + 480, HB.y - 600, HB.z + 92.15), False, True)
    await settle()
    state('west')
    await shot('c8_rooms_west')
except Exception:
    res['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    lps.set_editor_property('new_window_width', win_before[0]); lps.set_editor_property('new_window_height', win_before[1])
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(ROOT + 'part4_results.json', 'w'), indent=1, default=str)
RESULT = res
