# Part 1 captures: three TMP_ Hornets beside the soldier at the default camera. Five captures.
import unreal, json, os, math, traceback, datetime
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Hornet_1214/'
CAP = ROOT + 'captures/'
os.makedirs(CAP, exist_ok=True)
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
F = '/Game/Shamble/Vehicles/Empire/Hornet'
DO_CAPTURES = globals().get('DO_CAPTURES', True)
res = {'start': datetime.datetime.now().strftime('%H:%M:%S'), 'captures': []}
eas = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
S = (-3500.0, 500.0)
rx, ry = math.cos(math.radians(26)), math.sin(math.radians(26))
tmp = []
started = False

async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)

try:
    skm = unreal.load_asset(F + '/SK_Hornet')
    for k, d in enumerate((-350.0, 250.0, 600.0)):
        a = eas.spawn_actor_from_class(unreal.SkeletalMeshActor, V(S[0] + rx * d, S[1] + ry * d, 0.0), unreal.Rotator(0, 0, 26.0))
        a.set_actor_label('TMP_Hornet_%d' % (k + 1))
        c = a.get_editor_property('skeletal_mesh_component')
        c.set_skinned_asset_and_update(skm)
        c.set_editor_property('render_custom_depth', True)
        c.set_editor_property('custom_depth_stencil_value', 2)
        tmp.append(a)
    lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
    res['window_before'] = (lps.get_editor_property('new_window_width'), lps.get_editor_property('new_window_height'))
    lps.set_editor_property('new_window_width', 1920)
    lps.set_editor_property('new_window_height', 1080)
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    pcm = unreal.GameplayStatics.get_player_camera_manager(w, 0)
    cam = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera').generated_class())[0]
    cam.set_editor_property('bDebugCursorOverride', True, N)
    cam.set_editor_property('DebugCursorX', 0.0, N)
    cam.set_editor_property('DebugCursorY', 0.0, N)
    hs = [x for x in unreal.GameplayStatics.get_all_actors_of_class(w, unreal.SkeletalMeshActor) if x.get_actor_label().startswith('TMP_Hornet_')]
    hs.sort(key=lambda x: x.get_actor_label())
    comps = [h.get_editor_property('skeletal_mesh_component') for h in hs]
    res['hornets'] = [(h.get_actor_label(), [round(v) for v in h.get_actor_location().to_tuple()]) for h in hs]
    pawn.set_actor_location(V(S[0], S[1], 92.15), False, True)
    await ticks(3)
    cam.call_method('ResetTurn'); cam.call_method('Snap')
    last = None; still = 0
    for _ in range(250):
        await asyncio.sleep(0.02)
        p = pcm.get_camera_location()
        if last is not None and (p - last).length() < 0.05:
            still += 1
            if still >= 15: break
        else:
            still = 0
        last = p
    unreal.SystemLibrary.execute_console_command(w, 'r.Streaming.FullyLoadUsedTextures')
    await asyncio.sleep(3.0)
    loc = pcm.get_camera_location(); rot = pcm.get_camera_rotation()
    res['pose'] = {'pawn': [round(v, 1) for v in pawn.get_actor_location().to_tuple()], 'cam': [round(v, 1) for v in loc.to_tuple()], 'cam_rot': [round(rot.pitch, 2), round(rot.yaw, 2)]}
    # screen size of each Hornet at this camera (UE: 2 * max(0.5*P00, 0.5*P11) * R / D, P11 = 1/tan(6.5 deg))
    b = skm.get_bounds()
    def ss(h):
        o = h.get_actor_location() + V(0, 0, b.origin.z)
        return round(2 * 0.5 / math.tan(math.radians(6.5)) * b.sphere_radius / (o - loc).length(), 3)
    res['screen_sizes'] = [ss(h) for h in hs]
    if not DO_CAPTURES:
        raise RuntimeError('dry run')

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
        res['captures'].append((name, os.path.exists(p), os.path.getsize(p) if os.path.exists(p) else 0, datetime.datetime.now().strftime('%H:%M:%S')))

    def show(flags):
        for h, f in zip(hs, flags):
            h.set_actor_hidden_in_game(not f)

    # 1 as it is (auto LOD, 2048, stencil 2), H2 only
    show((False, True, False))
    await ticks(5)
    await shot('p1_as_it_is_2048')
    # 2 textures at 1024: LOD bias 1 on the four maps (put back to 0 below)
    texs = [unreal.load_asset(F + '/' + n) for n in ('T_Hornet_BC', 'T_Hornet_ID', 'T_Hornet_ART', 'T_Hornet_N')]
    for t in texs: t.set_editor_property('lod_bias', 1)
    unreal.SystemLibrary.execute_console_command(w, 'r.Streaming.FullyLoadUsedTextures')
    await asyncio.sleep(3.0)
    res['size_at_bias1'] = [t.blueprint_get_size_x() for t in texs]
    await shot('p1_as_it_is_1024')
    for t in texs: t.set_editor_property('lod_bias', 0)
    unreal.SystemLibrary.execute_console_command(w, 'r.Streaming.FullyLoadUsedTextures')
    await asyncio.sleep(3.0)
    # 3 LOD0, LOD1, LOD2 forced, side by side
    show((True, True, True))
    for c, lod in zip(comps, (1, 2, 3)):
        c.set_forced_lod(lod)
    await ticks(5)
    await shot('p1_lod0_lod1_lod2')
    for c in comps: c.set_forced_lod(0)
    # 4 stencil 2 (left) and stencil 4 (right)
    show((True, True, False))
    comps[1].set_custom_depth_stencil_value(4)
    await ticks(5)
    await shot('p1_stencil2_left_stencil4_right')
    comps[1].set_custom_depth_stencil_value(2)
    # 5 halftone and glints at 1 (left) and at 0 (right)
    mid = comps[1].create_dynamic_material_instance(0, None)
    mid.set_scalar_parameter_value('HalftoneStrength', 0.0)
    mid.set_scalar_parameter_value('GlintStrength', 0.0)
    await ticks(5)
    await shot('p1_halftone_glints_1_left_0_right')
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
        for n in ('T_Hornet_BC', 'T_Hornet_ID', 'T_Hornet_ART', 'T_Hornet_N'):
            t = unreal.load_asset(F + '/' + n)
            if t.get_editor_property('lod_bias') != 0: t.set_editor_property('lod_bias', 0)
        lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
        lps.set_editor_property('new_window_width', res['window_before'][0])
        lps.set_editor_property('new_window_height', res['window_before'][1])
    except Exception:
        pass
    res['tmp_left'] = [a.get_actor_label() for a in eas.get_all_level_actors() if a.get_actor_label().startswith('TMP_')]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(ROOT + 'look_results.json', 'w'), indent=1, default=str)
RESULT = res
