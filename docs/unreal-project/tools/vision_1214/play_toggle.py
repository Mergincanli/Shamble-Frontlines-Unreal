# The shade is off by default and switched with key B. No captures.
import unreal, json, os, traceback, datetime
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Vision_1214/'
LOG = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_log_dir()) + 'ShambleFrontlinesUnreal.log'
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
res = {'start': datetime.datetime.now().strftime('%H:%M:%S')}
started = False
showui_before = None

async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)

def logtail(size0):
    f = open(LOG, encoding='utf-8', errors='ignore'); f.seek(size0); txt = f.read(); f.close()
    return txt

try:
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    vc = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Vision/BPC_Vision').generated_class())[0]
    cam = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera').generated_class())[0]
    cam.set_editor_property('bDebugCursorOverride', True, N)
    cam.set_editor_property('DebugCursorX', 0.0, N)
    cam.set_editor_property('DebugCursorY', 0.0, N)
    await ticks(15)
    mpc = unreal.load_asset('/Game/Shamble/Core/Vision/MPC_Vision')
    rt = unreal.load_asset('/Game/Shamble/Core/Vision/RT_VisionRays')

    def state():
        vol = vc.get_editor_property('ShadeVolume')
        return {'bShadeOn': vc.get_editor_property('bShadeOn'), 'bDebugView': vc.get_editor_property('bDebugView'),
                'volume': vol.get_actor_label() if vol else None, 'volume_enabled': vol.get_editor_property('enabled') if vol else None,
                'mpc_strength': round(unreal.MaterialLibrary.get_scalar_parameter_value(w, mpc, 'Strength'), 3)}

    async def press(key):
        r = await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': key}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 0.05})
        await ticks(6)

    async def stat(tag):
        size0 = os.path.getsize(LOG)
        unreal.SystemLibrary.execute_console_command(w, 'stat dumpave -num=120 -ms=0')
        await asyncio.sleep(4.0)
        txt = logtail(size0)
        res['stat_' + tag] = [l.split('LogStats:')[1].strip()[:140] for l in txt.splitlines() if 'LogStats' in l and any(k in l for k in ('BPC_Vision_C.UpdateShade', 'BP_ThirdPersonCharacter_C.Vision ', 'K2_DrawTexture', 'BPC_Vision_C.UpdateVision'))][:6]

    async def gpu(tag):
        size0 = os.path.getsize(LOG)
        unreal.SystemLibrary.execute_console_command(w, 'ProfileGPU')
        await asyncio.sleep(3.0)
        txt = logtail(size0)
        res['gpu_' + tag] = [l.strip()[-140:] for l in txt.splitlines() if 'VisionShade' in l or 'ComicLook' in l][:6]
        res['gpu_' + tag + '_lines'] = len(txt.splitlines())

    showui_before = unreal.SystemLibrary.get_console_variable_int_value('r.ProfileGPU.ShowUI')
    unreal.SystemLibrary.execute_console_command(w, 'r.ProfileGPU.ShowUI 0')

    res['1_at_start'] = state()
    await stat('off')
    await gpu('off')
    await press('B')
    res['2_after_B'] = state()
    res['2_texels_every30deg'] = [round(unreal.RenderingLibrary.read_render_target_raw_pixel(w, rt, x, 0).r, 3) for x in range(0, 360, 30)]
    await stat('on')
    await gpu('on')
    await press('B')
    res['3_after_B_again'] = state()
    await press('V')
    res['4_after_V'] = state()
    await press('V')
    res['5_after_V_again'] = state()
except Exception:
    res['error'] = traceback.format_exc()[-1200:]
finally:
    try:
        if showui_before is not None:
            unreal.SystemLibrary.execute_console_command(None, 'r.ProfileGPU.ShowUI %d' % showui_before)
            res['showui_restored'] = unreal.SystemLibrary.get_console_variable_int_value('r.ProfileGPU.ShowUI')
    except Exception:
        res['showui_error'] = traceback.format_exc()[-300:]
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(ROOT + 'toggle_results.json', 'w'), indent=1, default=str)
RESULT = res
