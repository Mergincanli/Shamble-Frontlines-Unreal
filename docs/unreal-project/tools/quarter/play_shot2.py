import unreal, json, os, time, asyncio, math, traceback, importlib.util

out = {'clock': time.strftime('%H:%M:%S')}
proj = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())
d = proj + 'Saved/QuarterUpdate/'
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
eas = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
dummy_cls = unreal.load_asset('/Game/Shamble/Weapons/Targets/BP_TargetDummy').generated_class()
IA_MOVE = '/Game/Shamble/Core/Input/Actions/IA_Move.IA_Move'
TMP = {'TMP_Dummy_Balcony': (1400.0, -3120.0, 0.0)}
for a in eas.get_all_level_actors():
    if a.get_actor_label().startswith('TMP_'):
        eas.destroy_actor(a)
for lab, p in TMP.items():
    a = eas.spawn_actor_from_class(dummy_cls, unreal.Vector(*p))
    a.set_actor_label(lab)

started = False
try:
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    spec = importlib.util.spec_from_file_location('fp_tools', proj + 'docs/tools/fp_tools.py')
    fp = importlib.util.module_from_spec(spec); spec.loader.exec_module(fp)
    gw, pc, pawn, comp, cam = fp.game()
    comp.set_editor_property('bDebugCursorOverride', True, NV)
    comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
    comp.set_editor_property('bTurnHeld', False, NV)
    vs = unreal.WidgetLayoutLibrary.get_viewport_size(gw)
    rad_per_px = comp.get_editor_property('Settings').get_editor_property('TurnRadPerPixel')

    def loc():
        l = pawn.get_actor_location(); return (l.x, l.y, l.z)

    async def settle(maxs=6.0):
        t0 = time.time()
        while time.time() - t0 < maxs and not fp.settled(comp):
            await asyncio.sleep(0.05)
        await asyncio.sleep(0.2)

    async def turn_by(deg):
        delta = math.radians(deg) / (vs.x / 2.0 * rad_per_px)
        x0 = -delta / 2.0
        comp.set_editor_property('bTurnHeld', False, NV); comp.set_editor_property('DebugCursorX', x0, NV)
        await asyncio.sleep(0.12)
        comp.set_editor_property('bTurnHeld', True, NV)
        await asyncio.sleep(0.12)
        comp.set_editor_property('DebugCursorX', x0 + delta, NV)
        await asyncio.sleep(0.12)
        comp.set_editor_property('bTurnHeld', False, NV)
        await asyncio.sleep(0.1)
        comp.set_editor_property('DebugCursorX', 0.0, NV)
        await settle()
        return fp.cam_pose()['turn_deg']

    def project(P):
        pose = fp.cam_pose()
        rel = [P[i] - pose['loc'][i] for i in range(3)]
        X = sum(rel[i] * pose['f'][i] for i in range(3)); Y = sum(rel[i] * pose['r'][i] for i in range(3)); Z = sum(rel[i] * pose['u'][i] for i in range(3))
        th = math.tan(math.radians(pose['fov']) / 2.0)
        tv = th * vs.y / vs.x
        return (Y / X) / th, (Z / X) / tv

    stand = (1400.0, -2400.0); target = (1400.0, -3090.0, 150.0)
    pawn.set_actor_location(unreal.Vector(stand[0], stand[1], 92.15), False, True)
    comp.call_method('ResetTurn'); comp.call_method('Snap')
    await asyncio.sleep(0.6); await settle()
    res = {}
    res['turn'] = round(await turn_by(-26.0), 2)
    weapon = pawn.get_editor_property('Weapon')
    dm = unreal.GameplayStatics.get_all_actors_of_class(gw, dummy_cls)
    dm = sorted(dm, key=lambda a: math.hypot(a.get_actor_location().x - 1400.0, a.get_actor_location().y + 3120.0))[0]
    res['dummy_before'] = dm.get_editor_property('Health')
    n0 = weapon.get_editor_property('ShotsFired')
    hold = asyncio.ensure_future(call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'RightMouseButton'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 5.5}))
    await asyncio.sleep(0.3)
    held = []
    for i in range(8):
        cx, cy = project(target)
        comp.set_editor_property('DebugCursorX', cx, NV); comp.set_editor_property('DebugCursorY', cy, NV)
        await asyncio.sleep(0.42)
        held.append(bool(comp.get_editor_property('bAimHeld')))
    res['held'] = held
    res['cursor'] = [round(cx, 3), round(cy, 3)]
    ap = pawn.get_editor_property('AimPoint'); stg = weapon.get_editor_property('ShotTarget')
    res['aim_point'] = [round(ap.x, 1), round(ap.y, 1), round(ap.z, 1)]
    res['shot_target'] = [round(stg.x, 1), round(stg.y, 1), round(stg.z, 1)]
    mesh = [c for c in weapon.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'Mesh'][0]
    mz = mesh.get_socket_location('Muzzle')
    res['muzzle'] = [round(mz.x, 1), round(mz.y, 1), round(mz.z, 1)]
    click = await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'LeftMouseButton'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 0.05})
    await asyncio.sleep(0.25)
    hm = [c for c in weapon.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'HitMark'][0]
    hl = hm.get_world_location()
    res['shots'] = weapon.get_editor_property('ShotsFired') - n0
    res['hit_mark'] = [round(hl.x, 1), round(hl.y, 1), round(hl.z, 1)]
    res['hit_mark_visible'] = hm.is_visible()
    res['dummy_after'] = dm.get_editor_property('Health')
    res['click'] = str(click)[:300]
    hr = await hold
    res['hold'] = str(hr)[:400]
    # control for the walk test: walk straight at a closed wall bay of House B's front (bay x 840..1240 is the storey 1 wall right of the door)
    pawn.set_actor_location(unreal.Vector(5640.0, 6500.0, 92.15), False, True)
    comp.call_method('ResetTurn'); comp.call_method('Snap')
    comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
    await asyncio.sleep(0.6)
    await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'action': {'refPath': IA_MOVE}, 'value': {'x': -0.438, 'y': 0.899, 'z': 0}}], 'durationSeconds': 1.2})
    await asyncio.sleep(0.3)
    res['control_walk_into_wall_end'] = [round(v, 1) for v in loc()]
    out['shot_balcony_shelf'] = res
except Exception:
    out['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            out['stop_error'] = traceback.format_exc()[-300:]
    for a in eas.get_all_level_actors():
        if a.get_actor_label().startswith('TMP_'):
            eas.destroy_actor(a)
out['clock_end'] = time.strftime('%H:%M:%S')
json.dump(out, open(d + 'play_shot2.json', 'w'), indent=1)
RESULT = json.dumps(out)
