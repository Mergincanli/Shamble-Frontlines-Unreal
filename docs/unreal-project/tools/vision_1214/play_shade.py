# Part 2 in Play: check the ray texture, time the shade, then 5 captures (2 spots x shade on/off, 1 debug view).
import unreal, json, os, time, traceback, datetime, math
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Vision_1214/'
CAP = ROOT + 'captures/'
os.makedirs(CAP, exist_ok=True)
LOG = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_log_dir()) + 'ShambleFrontlinesUnreal.log'
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
DO_CAPTURES = globals().get('DO_CAPTURES', True)
res = {'start': datetime.datetime.now().strftime('%H:%M:%S'), 'captures': []}
started = False

async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)

try:
    lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
    res['window_before'] = (lps.get_editor_property('new_window_width'), lps.get_editor_property('new_window_height'))
    lps.set_editor_property('new_window_width', 1920)
    lps.set_editor_property('new_window_height', 1080)
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    pcm = unreal.GameplayStatics.get_player_camera_manager(w, 0)
    vc = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Vision/BPC_Vision').generated_class())[0]
    cam = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera').generated_class())[0]
    cam.set_editor_property('bDebugCursorOverride', True, N)
    cam.set_editor_property('DebugCursorX', 0.0, N)
    cam.set_editor_property('DebugCursorY', 0.0, N)
    await ticks(10)
    rt = unreal.load_asset('/Game/Shamble/Core/Vision/RT_VisionRays')

    async def place(x, y):
        pawn.set_actor_location(V(x, y, 92.15), False, True)
        await ticks(3)
        try:
            cam.call_method('ResetTurn')
            cam.call_method('Snap')
        except Exception as e:
            res['snap_err'] = str(e)[:200]
        # settle: camera location still for 15 ticks
        last = None; still = 0
        for _ in range(200):
            await asyncio.sleep(0.02)
            p = pcm.get_camera_location()
            if last is not None and (p - last).length() < 0.05:
                still += 1
                if still >= 15:
                    break
            else:
                still = 0
            last = p
        return pcm.get_camera_location(), pcm.get_camera_rotation()

    def texels():
        vals = []
        for x in range(0, 360, 5):
            c = unreal.RenderingLibrary.read_render_target_raw_pixel(w, rt, x, 0)
            vals.append(round(c.r, 3))
        return vals

    # 1 check the texture at the Player Start
    loc, rot = await place(0, 0)
    res['spot1_pose'] = {'pawn': [round(v, 1) for v in pawn.get_actor_location().to_tuple()], 'cam': [round(v, 1) for v in loc.to_tuple()], 'cam_rot': [round(rot.pitch, 2), round(rot.yaw, 2)], 'look_yaw': round(vc.get_editor_property('LookYaw'), 1)}
    tx = texels()
    res['texels_spot1_every10deg'] = tx
    ok = any(0.0 < v < 0.999 for v in tx) and any(v == 0.0 for v in tx)
    res['texture_ok'] = ok
    # 2 time the shade over 120 frames
    size0 = os.path.getsize(LOG)
    unreal.SystemLibrary.execute_console_command(w, 'stat dumpave -num=120 -ms=0')
    await asyncio.sleep(4.0)
    f = open(LOG, encoding='utf-8', errors='ignore'); f.seek(size0); txt = f.read(); f.close()
    res['stat_spot1'] = [l.split('LogStats:')[1].strip()[:150] for l in txt.splitlines() if 'LogStats' in l and any(k in l for k in ('BPC_Vision_C.UpdateShade', 'BPC_Vision_C.UpdateVision', 'BP_ThirdPersonCharacter_C.Vision ', 'World Tick Time', 'BPC_Vision_C.CanSee', 'K2_DrawTexture', 'LineTraceSingle -'))][:20]
    # the same with 2 degree steps
    vc.set_editor_property('ShadeRayStepDeg', 2.0, N)
    await ticks(10)
    res['texels_spot1_step2'] = texels()
    size0 = os.path.getsize(LOG)
    unreal.SystemLibrary.execute_console_command(w, 'stat dumpave -num=120 -ms=0')
    await asyncio.sleep(4.0)
    f = open(LOG, encoding='utf-8', errors='ignore'); f.seek(size0); txt = f.read(); f.close()
    res['stat_spot1_step2'] = [l.split('LogStats:')[1].strip()[:150] for l in txt.splitlines() if 'LogStats' in l and any(k in l for k in ('BPC_Vision_C.UpdateShade', 'BP_ThirdPersonCharacter_C.Vision ', 'K2_DrawTexture', 'LineTraceSingle -'))][:8]
    vc.set_editor_property('ShadeRayStepDeg', 1.0, N)
    await ticks(5)
    if not ok or not DO_CAPTURES:
        raise RuntimeError('stopped before captures: texture_ok=%s' % ok)

    async def shot(name):
        p = CAP + name + '.png'
        if os.path.exists(p):
            os.remove(p)
        unreal.SystemLibrary.execute_console_command(w, 'HighResShot 1920x1080 filename="%s"' % p)
        last = -1
        for _ in range(150):
            await asyncio.sleep(0.1)
            if os.path.exists(p):
                s = os.path.getsize(p)
                if s == last and s > 0:
                    break
                last = s
        res['captures'].append((name, os.path.exists(p), os.path.getsize(p) if os.path.exists(p) else 0, datetime.datetime.now().strftime('%H:%M:%S')))

    # spot 1: Player Start, default camera
    vc.set_editor_property('bShadeOn', True, N)
    await ticks(5)
    await shot('spot1_playerstart_shade_on')
    vc.set_editor_property('bShadeOn', False, N)
    await ticks(5)
    await shot('spot1_playerstart_shade_off')
    vc.set_editor_property('bShadeOn', True, N)
    # spot 2: south of House B, before its south-east corner
    loc, rot = await place(5600, 5000)
    res['spot2_pose'] = {'pawn': [round(v, 1) for v in pawn.get_actor_location().to_tuple()], 'cam': [round(v, 1) for v in loc.to_tuple()], 'cam_rot': [round(rot.pitch, 2), round(rot.yaw, 2)], 'look_yaw': round(vc.get_editor_property('LookYaw'), 1)}
    res['texels_spot2_every10deg'] = texels()
    await shot('spot2_houseB_corner_shade_on')
    vc.set_editor_property('bShadeOn', False, N)
    await ticks(5)
    await shot('spot2_houseB_corner_shade_off')
    vc.set_editor_property('bShadeOn', True, N)
    # debug view: stepped out past the corner, the corner dummy just seen
    loc, rot = await place(5870, 5000)
    vc.set_editor_property('bDebugView', True, N)
    await ticks(10)
    en = list(vc.get_editor_property('Enemies'))
    seen = list(vc.get_editor_property('Seen'))
    res['spot3_pose'] = {'pawn': [round(v, 1) for v in pawn.get_actor_location().to_tuple()], 'cam': [round(v, 1) for v in loc.to_tuple()], 'look_yaw': round(vc.get_editor_property('LookYaw'), 1),
                         'seen': {e.get_actor_label(): s for e, s in zip(en, seen)}}
    await shot('spot3_corner_debug_view')
except Exception:
    res['error'] = traceback.format_exc()[-1200:]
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
    json.dump(res, open(ROOT + 'shade_results.json', 'w'), indent=1, default=str)
RESULT = res
