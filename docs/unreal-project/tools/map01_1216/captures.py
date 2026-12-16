# Map 01 blockout: the five pictures. PART = 'top' (editor: one top-down orthographic scene capture of the whole map,
# X up and Y to the right like the sketch) or 'game' (Play: the default game camera with the soldier at base C, the foot
# of centre ramp C, the top of hill C and the centre). Files go to Saved/Map01_1216/, then copies to docs/map01/.
import unreal, json, math, os, shutil, time, importlib, importlib.util, traceback
PART = globals().get('PART', 'top')
DOCS = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/docs/'
OUT = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_saved_dir()) + 'Map01_1216/'
os.makedirs(OUT, exist_ok=True); os.makedirs(DOCS + 'map01', exist_ok=True)
L = json.load(open(DOCS + 'Claude outputs/Map01/Map01_Layout.json', encoding='utf-8'))
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
V = unreal.Vector
eas = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
res = {'part': PART}
PIL = importlib.import_module('PIL.Image') if importlib.util.find_spec('PIL') else None
res['pil'] = PIL is not None

def keep(src, name):
    if PIL:
        im = PIL.open(src).convert('RGB'); im.save(DOCS + 'map01/' + name + '.jpg', quality=88); return name + '.jpg'
    shutil.copyfile(src, DOCS + 'map01/' + name + '.png'); return name + '.png'

if PART == 'top':
    ew = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_editor_world()
    rt = unreal.RenderingLibrary.create_render_target2d(ew, 2048, 2048, unreal.TextureRenderTargetFormat.RTF_RGBA8)
    cap = eas.spawn_actor_from_class(unreal.SceneCapture2D, V(650.0, 210.0, 12000.0), unreal.Rotator(roll=0.0, pitch=-90.0, yaw=0.0))
    cap.set_actor_label('TMP_TopCapture')
    try:
        c = cap.capture_component2d
        c.set_editor_property('projection_type', unreal.CameraProjectionMode.ORTHOGRAPHIC)
        c.set_editor_property('ortho_width', 39500.0)
        c.set_editor_property('capture_source', unreal.SceneCaptureSource.SCS_FINAL_COLOR_LDR)
        c.set_editor_property('texture_target', rt)
        c.set_editor_property('capture_every_frame', False)
        c.set_editor_property('capture_on_movement', False)
        c.capture_scene()
        await asyncio.sleep(1.0)
        c.capture_scene()
        await asyncio.sleep(1.0)
        unreal.RenderingLibrary.export_render_target(ew, rt, OUT, 'map01_top')
        await asyncio.sleep(0.5)
        files = [f for f in os.listdir(OUT) if f.startswith('map01_top')]
        res['files'] = files
        res['kept'] = keep(OUT + files[0], 'map01_top_down') if files else None
    finally:
        eas.destroy_actor(cap)

if PART == 'game':
    def centroid(p): return (sum(q[0] for q in p) / len(p), sum(q[1] for q in p) / len(p))
    hillC = [h for h in L['hills'] if h['id'] == 'Hill_C'][0]['poly']
    r = [x for x in L['ramps'] if x['id'] == 'Ramp_Centre_C'][0]
    spots = [('base_C', L['team_starts'][0]['center'], 92.15),
             ('ramp_foot_centre_C', (r['foot_mid'][0] + r['down_dir'][0] * 2.0, r['foot_mid'][1] + r['down_dir'][1] * 2.0), 92.15),
             ('hill_C_top', centroid(hillC), 442.15),
             ('centre', (0.0, -5.0), 442.15)]
    started = False
    try:
        await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 2.0})
        started = True
        gw = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
        pawn = unreal.GameplayStatics.get_player_pawn(gw, 0)
        cam = pawn.get_editor_property('ShambleCamera')
        cam.set_editor_property('bDebugCursorOverride', True, NV); cam.set_editor_property('DebugCursorX', 0.0, NV); cam.set_editor_property('DebugCursorY', 0.0, NV)
        await asyncio.sleep(1.0)
        pcm = unreal.GameplayStatics.get_player_camera_manager(gw, 0)
        res['shots'] = []
        for name, p, z in spots:
            pawn.set_actor_location(V(p[0] * 100.0, p[1] * 100.0, z), False, True)
            pawn.get_movement_component().stop_movement_immediately()
            cam.call_method('Snap')
            await asyncio.sleep(2.0)
            fn = OUT + 'map01_' + name + '.png'
            if os.path.exists(fn): os.remove(fn)
            unreal.SystemLibrary.execute_console_command(gw, 'HighResShot 1920x1080 filename="%s"' % fn)
            last = -1; t0 = time.time()
            while time.time() - t0 < 20:
                await asyncio.sleep(0.5)
                if os.path.exists(fn):
                    s = os.path.getsize(fn)
                    if s == last and s > 0: break
                    last = s
            l = pawn.get_actor_location()
            res['shots'].append({'name': name, 'soldier': [round(l.x), round(l.y), round(l.z)], 'camera_yaw': round(pcm.get_camera_rotation().yaw, 1),
                                 'file': keep(fn, 'map01_' + name) if os.path.exists(fn) else None})
    except Exception:
        res['error'] = traceback.format_exc()[-1500:]
    finally:
        if started:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
RESULT = res
