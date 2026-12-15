# Frame cost with the soldier inside House B (ground floor) at the default camera: stat dumpave (game thread) and ProfileGPU (GPU).
import unreal, json, os, re, traceback, datetime
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/SeeThrough_1214/'
LOG = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_log_dir()) + 'ShambleFrontlinesUnreal.log'
TAG = globals().get('TAG', 'before')
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
res = {'tag': TAG, 'start': datetime.datetime.now().strftime('%H:%M:%S')}
started = False
showui = None
try:
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    cam = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera').generated_class())[0]
    cam.set_editor_property('bDebugCursorOverride', True, N)
    cam.set_editor_property('DebugCursorX', 0.0, N); cam.set_editor_property('DebugCursorY', 0.0, N)
    pawn.set_actor_location(V(5240, 5760, 93.15), False, True)
    for _ in range(5): await asyncio.sleep(0.02)
    cam.call_method('ResetTurn'); cam.call_method('Snap')
    await asyncio.sleep(2.0)
    size0 = os.path.getsize(LOG)
    unreal.SystemLibrary.execute_console_command(w, 'stat dumpave -num=120 -ms=0')
    await asyncio.sleep(4.0)
    showui = unreal.SystemLibrary.get_console_variable_int_value('r.ProfileGPU.ShowUI')
    unreal.SystemLibrary.execute_console_command(w, 'r.ProfileGPU.ShowUI 0')
    gpu = []
    for _ in range(3):
        s0 = os.path.getsize(LOG)
        unreal.SystemLibrary.execute_console_command(w, 'ProfileGPU')
        await asyncio.sleep(1.5)
        f = open(LOG, encoding='utf-8', errors='ignore'); f.seek(s0); t = f.read(); f.close()
        m = re.findall(r'(\d+\.\d+)\s*ms[^\n]*?(?:Frame|FRAME|Scene|SceneRender)', t)
        gpu.append([l.strip()[-160:] for l in t.splitlines() if 'ms' in l and ('Total' in l or 'Frame' in l or 'Scene' in l)][:6])
    res['gpu_lines'] = gpu
    f = open(LOG, encoding='utf-8', errors='ignore'); f.seek(size0); txt = f.read(); f.close()
    res['stat'] = [l.split('LogStats:')[1].strip()[:130] for l in txt.splitlines() if 'LogStats' in l and any(k in l for k in (' FrameTime ', 'Game thread', 'World Tick Time', 'RenderThread', 'BP_SeeThrough', 'Render thread'))][:12]
except Exception:
    res['error'] = traceback.format_exc()[-1200:]
finally:
    try:
        if showui is not None:
            unreal.SystemLibrary.execute_console_command(None, 'r.ProfileGPU.ShowUI %d' % showui)
    except Exception:
        pass
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    res['showui_after'] = unreal.SystemLibrary.get_console_variable_int_value('r.ProfileGPU.ShowUI')
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(ROOT + 'cost_%s.json' % TAG, 'w'), indent=1, default=str)
RESULT = res
