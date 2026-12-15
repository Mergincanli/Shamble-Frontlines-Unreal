# Part 2 in Play, no captures: bone axes, getting in, driving, lean, curb/step, doorway, getting out.
import unreal, json, math, traceback, datetime
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Hornet_1214/'
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
CS = unreal.RelativeTransformSpace.RTS_COMPONENT
res = {'start': datetime.datetime.now().strftime('%H:%M:%S')}
started = False

async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)

async def press(key, dur=0.05):
    return await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': key}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': dur})

try:
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    pawn = unreal.GameplayStatics.get_player_pawn(w, 0)
    cam = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Camera/BPC_ShambleFollowCamera').generated_class())[0]
    vc = pawn.get_components_by_class(unreal.load_asset('/Game/Shamble/Core/Vision/BPC_Vision').generated_class())[0]
    cam.set_editor_property('bDebugCursorOverride', True, N)
    cam.set_editor_property('DebugCursorX', 0.0, N)
    cam.set_editor_property('DebugCursorY', 0.0, N)
    hcls = unreal.load_asset('/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet').generated_class()
    h = [a for a in unreal.GameplayStatics.get_all_actors_of_class(w, hcls)][0]
    mesh = h.get_editor_property('mesh')
    await ticks(10)
    res['hornet_start'] = [round(v, 1) for v in h.get_actor_location().to_tuple()]
    res['fx_pieces'] = (len(h.get_editor_property('Tracers')), len(h.get_editor_property('Marks')), h.get_editor_property('Beam') is not None)

    # 1 bone axes: tick off, set one value at a time, read the bones in component space
    h.set_actor_tick_enabled(False)
    def bones():
        out = {}
        for b in ('wheel_roll', 'chassis', 'head_turn', 'head_nod', 'muzzle'):
            t = mesh.get_socket_transform(b, CS)
            q = t.rotation
            out[b] = {'loc': [round(v, 2) for v in t.translation.to_tuple()], 'X': [round(v, 3) for v in q.get_axis_x().to_tuple()]}
        return out
    axes = {}
    for var, val in (('none', 0), ('WheelRollDeg', 30.0), ('LeanDeg', 20.0), ('GunYawDeg', 30.0), ('GunNodDeg', 20.0)):
        for n in ('WheelRollDeg', 'LeanDeg', 'GunYawDeg', 'GunNodDeg'):
            h.set_editor_property(n, 0.0, N)
        if var != 'none':
            h.set_editor_property(var, val, N)
        await ticks(4)
        axes[var] = bones()
    res['axes'] = axes
    for n in ('WheelRollDeg', 'LeanDeg', 'GunYawDeg', 'GunNodDeg'):
        h.set_editor_property(n, 0.0, N)
    h.set_actor_tick_enabled(True)

    # 2 get in: soldier 2 m from the Hornet's middle, on its east side
    hl = h.get_actor_location()
    pawn.set_actor_location(V(hl.x + 200, hl.y, 92.15), False, True)
    await ticks(10)
    weapon_before = pawn.get_editor_property('Weapon')
    await press('E')
    await ticks(10)
    rider = h.get_editor_property('Rider')
    res['enter'] = {'driven': h.get_editor_property('bDriven'), 'rider': rider.get_name() if rider else None,
                    'soldier_hidden': pawn.is_hidden() if hasattr(pawn, 'is_hidden') else None,
                    'attached_to': pawn.get_attach_parent_actor().get_name() if pawn.get_attach_parent_actor() else None,
                    'soldier_weapon': str(pawn.get_editor_property('Weapon')), 'rifle_hidden': weapon_before.is_hidden() if weapon_before and hasattr(weapon_before, 'is_hidden') else None,
                    'soldier_loc_minus_hornet': [round(v, 1) for v in (pawn.get_actor_location() - h.get_actor_location()).to_tuple()],
                    'eye_source': str(vc.get_editor_property('EyeSource')), 'hornet_in_ignore': h in list(vc.get_editor_property('IgnoreActors'))}
    eye = vc.call_method('GetEye')
    res['enter']['vision_eye'] = [round(v, 1) for v in eye[0].to_tuple()] if isinstance(eye, tuple) else str(eye)
    res['enter']['head_nod'] = [round(v, 1) for v in mesh.get_socket_location('head_nod').to_tuple()]

    # 3 the drive lane: x = -3100, facing +y
    def put(x, y, yaw):
        h.set_editor_property('Speed', 0.0, N); h.set_editor_property('LeanDeg', 0.0, N); h.set_editor_property('LeanVelDegS', 0.0, N)
        h.set_actor_location_and_rotation(V(x, y, 141.0), unreal.Rotator(0, 0, yaw), False, True)

    async def drive(keys, dur, tag, every=1):
        samples = []
        task = asyncio.ensure_future(call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': k}, 'value': {'x': 1, 'y': 0, 'z': 0}} for k in keys], 'durationSeconds': dur})) if keys else None
        t0 = unreal.GameplayStatics.get_time_seconds(w)
        while True:
            await asyncio.sleep(0.02)
            t = unreal.GameplayStatics.get_time_seconds(w) - t0
            l = h.get_actor_location()
            samples.append((round(t, 3), round(h.get_editor_property('Speed'), 1), round(h.get_editor_property('LeanDeg'), 2), round(l.x, 1), round(l.y, 1), round(l.z, 1), round(h.get_actor_rotation().yaw, 2)))
            if t > dur + 0.05:
                break
        if task:
            await task
        res['drive_' + tag] = samples
        return samples

    put(-3100, -2400, 90.0)
    await ticks(10)
    await drive(['W'], 2.4, 'W')
    await drive([], 1.0, 'coast')
    await drive(['S'], 2.2, 'S')
    await drive([], 0.6, 'settle')
    put(-3100, -2400, 90.0)
    await ticks(5)
    await drive(['A'], 1.0, 'A_spot')
    await drive(['D'], 1.0, 'D_spot')
    # 4 curb then step: lane x = -2700
    put(-2700, -1700, 90.0)
    await ticks(5)
    await drive(['W'], 2.6, 'curb_step')
    # 5 the doorway: House A's open front door A009 (wall y 3154 to 3225, door centre x 1240), from the street side
    put(1240, 3900, -90.0)
    await ticks(5)
    await drive(['W'], 2.0, 'doorway')
    # 6 out
    put(-3100, -1000, 90.0)
    await ticks(10)
    await press('E')
    await ticks(10)
    res['exit'] = {'driven': h.get_editor_property('bDriven'), 'attached_to': pawn.get_attach_parent_actor().get_name() if pawn.get_attach_parent_actor() else None,
                   'soldier_loc': [round(v, 1) for v in pawn.get_actor_location().to_tuple()], 'hornet_loc': [round(v, 1) for v in h.get_actor_location().to_tuple()],
                   'soldier_hidden': pawn.is_hidden() if hasattr(pawn, 'is_hidden') else None, 'weapon': str(pawn.get_editor_property('Weapon')),
                   'eye_source': str(vc.get_editor_property('EyeSource')), 'hornet_in_ignore': h in list(vc.get_editor_property('IgnoreActors')),
                   'movement_mode': str(pawn.get_editor_property('character_movement').get_editor_property('movement_mode'))}
except Exception:
    res['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(ROOT + 'drive_results.json', 'w'), indent=1, default=str)
RESULT = res
