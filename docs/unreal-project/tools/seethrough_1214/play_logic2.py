# Play test 2 of BP_SeeThrough without captures: material swap in and out, hitch on entering, live cut height, stairwell on floor 1.
import unreal, json, traceback, datetime, time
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
    st = unreal.GameplayStatics.get_all_actors_of_class(w, unreal.load_asset('/Game/Shamble/Core/SeeThrough/BP_SeeThrough').generated_class())[0]
    await ticks(10)
    pieces = list(st.get_editor_property('Pieces'))
    res['n_pieces'] = len(pieces)
    res['n_swap'] = len(st.get_editor_property('SwapMeshes'))
    allsm = unreal.GameplayStatics.get_all_actors_of_class(w, unreal.StaticMeshActor)
    b011 = [a for a in allsm if a.get_actor_label().startswith('B011')][0]
    b038 = [a for a in allsm if a.get_actor_label().startswith('B038')][0]
    a_piece = [a for a in allsm if a.get_attach_parent_actor() and a.get_attach_parent_actor().get_actor_label() == 'House_A'][0]
    res['b038_in_pieces'] = b038 in pieces

    def mats(tag):
        res['mats_' + tag] = {'B011': b011.static_mesh_component.get_materials()[0].get_name(),
                              'HouseA_' + a_piece.get_actor_label()[:6]: a_piece.static_mesh_component.get_materials()[0].get_name(),
                              'swapped': st.get_editor_property('bSwapped'),
                              'B038_hidden': b038.get_editor_property('hidden'),
                              'house': st.get_editor_property('CurHouse'), 'floor': st.get_editor_property('CurFloor')}

    def place(x, y, floor_z):
        pawn.set_actor_location(V(x, y, floor_z + 92.15), False, True)

    place(4300, 6600, 0); await ticks(10); cam.call_method('ResetTurn'); cam.call_method('Snap'); await ticks(20)
    mats('outside')
    # entering: frame times around the swap
    dts = []
    for _ in range(8):
        await asyncio.sleep(0.0); dts.append(round(unreal.GameplayStatics.get_world_delta_seconds(w) * 1000, 1)); await ticks(1)
    place(5240, 5760, 1)
    for _ in range(20):
        await ticks(1); dts.append(round(unreal.GameplayStatics.get_world_delta_seconds(w) * 1000, 1))
    res['dt_ms_around_enter'] = dts
    await ticks(10)
    mats('inside')
    # live cut height
    st.set_editor_property('CutHeightCm', 150.0, N); await ticks(5)
    res['applied_cut_after_live_change'] = st.get_editor_property('AppliedCut')
    st.set_editor_property('CutHeightCm', 125.0, N); await ticks(5)
    # floor 1 by the stairs: feet on step 14, then onto the landing
    place(4600 + 834 + 29 * 14 - 14.5, 6200 - 640, 1 + 350); await ticks(15)
    mats('floor1')
    # leaving: walls rise, then the kit materials come back
    place(4300, 6600, 0)
    t0 = time.time(); seq = []
    for _ in range(30):
        await ticks(1)
        seq.append((round(time.time() - t0, 2), st.get_editor_property('bSwapped'), round(max(list(st.get_editor_property('PDrop')) or [0]), 2)))
    res['leave_seq'] = seq[::3]
    mats('outside_again')
except Exception:
    res['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(ROOT + 'logic2_results.json', 'w'), indent=1, default=str)
RESULT = res
