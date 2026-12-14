# Part 1: Play Lvl_Design_01 after the restart. Does the soldier have the rifle; does one shot hit the 8 m dummy?
# Reads values only. No capture. Based on docs/tools/quarter/play_shot2.py.
import unreal, json, os, time, asyncio, math, traceback, importlib.util

out = {'clock': time.strftime('%H:%M:%S')}
proj = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())
d = proj + 'Saved/FollowUp_1214/'
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
dummy_cls = unreal.load_asset('/Game/Shamble/Weapons/Targets/BP_TargetDummy').generated_class()
ps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
win0 = (ps.get_editor_property('new_window_width'), ps.get_editor_property('new_window_height'))
out['play_window_found'] = win0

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
    out['viewport'] = [vs.x, vs.y]
    out['world'] = gw.get_path_name()
    out['game_mode'] = unreal.GameplayStatics.get_game_mode(gw).get_class().get_path_name()
    out['pawn_class'] = pawn.get_class().get_path_name()
    l = pawn.get_actor_location(); out['pawn_at_start'] = [round(l.x, 1), round(l.y, 1), round(l.z, 1)]
    sk = pawn.get_components_by_class(unreal.SkeletalMeshComponent)[0]
    out['soldier_mesh'] = sk.get_skeletal_mesh_asset().get_path_name()
    ai = sk.get_anim_instance()
    out['soldier_anim'] = ai.get_class().get_path_name() if ai else None

    # ---- the rifle
    weapon = pawn.get_editor_property('Weapon')
    rifle = {'actor': weapon.get_class().get_path_name() if weapon else None}
    if weapon:
        rifle['attached_to'] = weapon.get_attach_parent_actor().get_name() if weapon.get_attach_parent_actor() else None
        rifle['socket'] = str(weapon.root_component.get_attach_socket_name())
        rifle['parent_component'] = weapon.root_component.get_attach_parent().get_name() if weapon.root_component.get_attach_parent() else None
        mesh = [c for c in weapon.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'Mesh'][0]
        rifle['mesh'] = mesh.static_mesh.get_path_name() if mesh.static_mesh else None
        rifle['materials'] = [mesh.get_material(i).get_path_name() if mesh.get_material(i) else None for i in range(mesh.get_num_materials())]
        rifle['visible'] = mesh.is_visible()
        gl = mesh.get_socket_location('Muzzle'); hand = sk.get_socket_location('HandGrip_R')
        rifle['muzzle_to_hand_cm'] = round(math.dist([gl.x, gl.y, gl.z], [hand.x, hand.y, hand.z]), 1)
    out['rifle'] = rifle

    async def settle(maxs=6.0):
        t0 = time.time()
        while time.time() - t0 < maxs and not fp.settled(comp):
            await asyncio.sleep(0.05)
        await asyncio.sleep(0.2)

    rad_per_px = comp.get_editor_property('Settings').get_editor_property('TurnRadPerPixel')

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

    # ---- one shot at Target_Near_8m from where he spawned
    dms = unreal.GameplayStatics.get_all_actors_of_class(gw, dummy_cls)
    dm = [a for a in dms if a.get_actor_label() == 'Target_Near_8m']
    dm = dm[0] if dm else sorted(dms, key=lambda a: math.hypot(a.get_actor_location().x - 760.0, a.get_actor_location().y - 250.0))[0]
    dl = dm.get_actor_location()
    shot = {'dummy': dm.get_actor_label(), 'dummy_at': [round(dl.x, 1), round(dl.y, 1), round(dl.z, 1)],
            'distance_m': round(math.hypot(dl.x - l.x, dl.y - l.y) / 100.0, 2)}
    await asyncio.sleep(0.5); await settle()
    bearing = math.degrees(math.atan2(dl.y - l.y, dl.x - l.x))
    want = ((bearing - fp.cam_pose()['rot'][1] + 180.0) % 360.0) - 180.0
    shot['turn'] = round(await turn_by(want), 2)
    target = (dl.x, dl.y, dl.z + 130.0)
    shot['dummy_before'] = dm.get_editor_property('Health')
    n0 = weapon.get_editor_property('ShotsFired')
    hold = asyncio.ensure_future(call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'RightMouseButton'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 5.2}))
    await asyncio.sleep(0.3)
    held = []
    for i in range(8):
        cx, cy = project(target)
        comp.set_editor_property('DebugCursorX', cx, NV); comp.set_editor_property('DebugCursorY', cy, NV)
        await asyncio.sleep(0.42)
        held.append(bool(comp.get_editor_property('bAimHeld')))
    shot['aim_held'] = held
    shot['cursor'] = [round(cx, 3), round(cy, 3)]
    ap = pawn.get_editor_property('AimPoint'); stg = weapon.get_editor_property('ShotTarget')
    shot['aim_point'] = [round(ap.x, 1), round(ap.y, 1), round(ap.z, 1)]
    shot['shot_target'] = [round(stg.x, 1), round(stg.y, 1), round(stg.z, 1)]
    click = await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'LeftMouseButton'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 0.05})
    await asyncio.sleep(0.25)
    hm = [c for c in weapon.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'HitMark'][0]
    hl = hm.get_world_location()
    shot['shots'] = weapon.get_editor_property('ShotsFired') - n0
    shot['hit_mark'] = [round(hl.x, 1), round(hl.y, 1), round(hl.z, 1)]
    shot['hit_mark_visible'] = hm.is_visible()
    shot['hit_mark_to_dummy_axis_cm'] = round(math.hypot(hl.x - dl.x, hl.y - dl.y), 1)
    shot['dummy_after'] = dm.get_editor_property('Health')
    shot['click'] = str(click)[:300]
    await hold
    shot['soldier_end'] = [round(v, 1) for v in fp.v3(pawn.get_actor_location())]
    out['shot'] = shot
except Exception:
    out['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            out['stop_error'] = traceback.format_exc()[-300:]
    await asyncio.sleep(0.5)
    win1 = (ps.get_editor_property('new_window_width'), ps.get_editor_property('new_window_height'))
    out['play_window_after'] = win1
    if win1 != win0:
        ps.set_editor_property('new_window_width', win0[0]); ps.set_editor_property('new_window_height', win0[1])
        out['play_window_restored'] = (ps.get_editor_property('new_window_width'), ps.get_editor_property('new_window_height'))
out['clock_end'] = time.strftime('%H:%M:%S')
json.dump(out, open(d + 'play_part1.json', 'w'), indent=1)
RESULT = json.dumps(out)
