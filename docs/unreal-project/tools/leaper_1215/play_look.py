# Leaper, Part 1: captures at the default game camera, 1920x1080, and the screen size and LOD it shows.
# 1 front (camera looking -y at the Leaper's front), 2 side (camera looking +x at its left side), both with the conscript
# and the Hornet; 3 and 4: LOD0+LOD1 and LOD2+LOD3 forced, side by side (Leaper_Test and one TMP_ copy), joined later.
import unreal, json, os, math, traceback, datetime
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Leaper_1215/'
CAP = ROOT + 'captures/'
os.makedirs(CAP, exist_ok=True)
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
res = {'start': datetime.datetime.now().strftime('%H:%M:%S'), 'captures': [], 'views': {}}
eas = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
started = False
tmp = []

async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)

try:
    lt = [a for a in eas.get_all_level_actors() if a.get_actor_label() == 'Leaper_Test'][0]
    t = eas.duplicate_actor(lt, None, V(0, 0, 0))
    t.set_actor_location(V(-400.0, 3700.0, 0.0), False, True)
    t.set_actor_label('TMP_Leaper_LOD')
    tmp.append(t)
    lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
    res['window_before'] = (lps.get_editor_property('new_window_width'), lps.get_editor_property('new_window_height'))
    lps.set_editor_property('new_window_width', 1920)
    lps.set_editor_property('new_window_height', 1080)
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    pcm = unreal.GameplayStatics.get_player_camera_manager(w, 0)
    cam = pawn.get_editor_property('ShambleCamera')
    cam.set_editor_property('bDebugCursorOverride', True, N)
    cam.set_editor_property('DebugCursorX', 0.0, N)
    cam.set_editor_property('DebugCursorY', 0.0, N)
    acts = {a.get_actor_label(): a for a in unreal.GameplayStatics.get_all_actors_of_class(w, unreal.Actor)}
    leaper = acts['Leaper_Test']; lod_copy = acts['TMP_Leaper_LOD']; hornet = acts['Hornet_Test']
    dummies = [acts[n] for n in acts if n.startswith('Hornet_Dummy_')]
    lc = leaper.get_editor_property('skeletal_mesh_component'); tc = lod_copy.get_editor_property('skeletal_mesh_component')
    skm = unreal.load_asset('/Game/Shamble/Vehicles/Soviets/Leaper/SK_Leaper')
    B = skm.get_bounds()
    R = B.sphere_radius
    res['sphere_radius'] = round(R, 1)

    async def view(spot, yaw_target):
        pawn.set_actor_location(V(spot[0], spot[1], 92.15), False, True)
        await ticks(3)
        cam.call_method('ResetTurn'); cam.call_method('Snap')
        await ticks(5)
        yaw0 = pcm.get_camera_rotation().yaw

        async def settle_cam():
            last = None; still = 0
            for _ in range(400):
                await asyncio.sleep(0.02)
                p = pcm.get_camera_location()
                if last is not None and (p - last).length() < 0.05:
                    still += 1
                    if still >= 15: return
                else:
                    still = 0
                last = p

        async def drag(delta, x0=-0.02):
            # one middle-mouse drag with the debug cursor (as fp_tools.drag): park, hold, move, release
            cam.set_editor_property('bTurnHeld', False, N); cam.set_editor_property('DebugCursorX', x0, N)
            await ticks(3)
            cam.set_editor_property('bTurnHeld', True, N)
            await ticks(3)
            cam.set_editor_property('DebugCursorX', x0 + delta, N)
            await ticks(3)
            cam.set_editor_property('bTurnHeld', False, N)
            await ticks(2)
            cam.set_editor_property('DebugCursorX', 0.0, N)

        k = None
        for _ in range(10):
            cur = pcm.get_camera_rotation().yaw
            diff = ((yaw_target - cur + 180) % 360) - 180
            if abs(diff) < 0.5:
                break
            dl = 0.1 if k is None else max(-0.9, min(0.9, diff / k))
            await drag(dl)
            await settle_cam()
            got = ((pcm.get_camera_rotation().yaw - cur + 180) % 360) - 180
            if abs(dl) > 1e-6 and abs(got) > 1e-3:
                k = got / dl
        await settle_cam()
        loc = pcm.get_camera_location(); rot = pcm.get_camera_rotation()
        fov = pcm.get_fov_angle()
        vp = unreal.WidgetLayoutLibrary.get_viewport_size(w)
        aspect = vp.x / vp.y if vp.y else 16 / 9
        p00 = 1.0 / math.tan(math.radians(fov) / 2)
        sm = max(0.5 * p00, 0.5 * p00 * aspect)
        def ss(c):
            o = c.get_owner().get_actor_location() + V(0, 0, B.origin.z)
            return round(2 * sm * R / max(1.0, (o - loc).length()), 3)
        return {'yaw0': round(yaw0, 2), 'cam_yaw': round(rot.yaw, 2), 'cam_pitch': round(rot.pitch, 2),
                'cam': [round(v, 1) for v in loc.to_tuple()], 'pawn': [round(v, 1) for v in pawn.get_actor_location().to_tuple()],
                'fov': round(fov, 3), 'aspect': round(aspect, 4), 'leaper_screen_size': ss(lc), 'copy_screen_size': ss(tc),
                'leaper_dist_cm': round((lc.get_owner().get_actor_location() + V(0, 0, B.origin.z) - loc).length())}

    async def shot(name):
        p = CAP + name + '.png'
        if os.path.exists(p): os.remove(p)
        unreal.SystemLibrary.execute_console_command(w, 'HighResShot 1920x1080 filename="%s"' % p)
        last = -1
        for _ in range(200):
            await asyncio.sleep(0.1)
            if os.path.exists(p):
                s = os.path.getsize(p)
                if s == last and s > 0: break
                last = s
        res['captures'].append((name, os.path.exists(p), os.path.getsize(p) if os.path.exists(p) else 0, datetime.datetime.now().strftime('%H:%M:%S')))

    unreal.SystemLibrary.execute_console_command(w, 'r.Streaming.FullyLoadUsedTextures')
    if not globals().get('ONLY_LODS', False):
        # 1 front: Hornet_Test where it stands, the soldier between them, the copy hidden
        lod_copy.set_actor_hidden_in_game(True)
        res['views']['front'] = await view((-800.0, 3450.0), -90.0)
        await asyncio.sleep(3.0)
        await shot('leaper_1_front')
        # 2 side: the camera looks +x at the Leaper's left side; the Hornet moved (Play only) in front of the Leaper's nose
        hornet.set_actor_location(V(-400.0, 3900.0, 141.0), False, True)
        res['views']['side'] = await view((-650.0, 3480.0), 0.0)
        await asyncio.sleep(3.0)
        await shot('leaper_2_side')
    # 3, 4: LODs forced, side by side, from the side; Hornet, dummies and soldier hidden
    hornet.set_actor_hidden_in_game(True)
    for d in dummies: d.set_actor_hidden_in_game(True)
    lod_copy.set_actor_hidden_in_game(False)
    res['views']['lods'] = await view(globals().get('LOD_SPOT', (-400.0, 3350.0)), 0.0)
    pawn.set_actor_hidden_in_game(True)
    for wpn in unreal.GameplayStatics.get_all_actors_of_class(w, unreal.load_class(None, '/Game/Shamble/Weapons/AMK9/BP_Weapon_AMK9.BP_Weapon_AMK9_C')):
        wpn.set_actor_hidden_in_game(True)
    lc.set_forced_lod(1); tc.set_forced_lod(2)
    await asyncio.sleep(2.0)
    await shot('leaper_3_lod0_lod1')
    lc.set_forced_lod(3); tc.set_forced_lod(4)
    await asyncio.sleep(2.0)
    await shot('leaper_4_lod2_lod3')
    lc.set_forced_lod(0); tc.set_forced_lod(0)
    res['lod_count'] = lc.get_num_lods() if hasattr(lc, 'get_num_lods') else None
except Exception:
    res['error'] = traceback.format_exc()[-1200:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    for a in tmp:
        try: a.destroy_actor()
        except Exception: pass
    try:
        lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
        lps.set_editor_property('new_window_width', res['window_before'][0])
        lps.set_editor_property('new_window_height', res['window_before'][1])
    except Exception:
        pass
    res['tmp_left'] = [a.get_actor_label() for a in eas.get_all_level_actors() if a.get_actor_label().startswith('TMP_')]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(ROOT + 'look_results.json', 'w'), indent=1, default=str)
RESULT = res



