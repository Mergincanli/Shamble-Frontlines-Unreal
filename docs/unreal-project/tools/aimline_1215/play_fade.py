# Aim line, no hit: from the Hornet at open floor 12 m away (inside its 22 m range) and 29 m away (past it). No captures.
import unreal, json, math, time, traceback, datetime, importlib.util
OUT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/AimLine_1215/'
proj = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())
V = unreal.Vector
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
res = {'start': datetime.datetime.now().strftime('%H:%M:%S'), 'tests': {}}
started = False
def r1(v): return [round(x, 1) for x in v.to_tuple()]
try:
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    spec = importlib.util.spec_from_file_location('fp_tools', proj + 'docs/tools/fp_tools.py')
    fp = importlib.util.module_from_spec(spec); spec.loader.exec_module(fp)
    gw, pc, pawn, comp, cam = fp.game()
    comp.set_editor_property('bDebugCursorOverride', True, NV)
    comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
    vs = unreal.WidgetLayoutLibrary.get_viewport_size(gw)
    line = pawn.get_editor_property('AimLine')
    lc = [c for c in line.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'Line'][0]
    dc = [c for c in line.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'Dot'][0]
    by = {a.get_actor_label(): a for a in unreal.GameplayStatics.get_all_actors_of_class(gw, unreal.Actor)}
    hn = by['Hornet_Test']; hl = hn.get_actor_location()
    hm = hn.get_components_by_class(unreal.SkeletalMeshComponent)[0]

    async def settle(maxs=5.0):
        t0 = time.time()
        while time.time() - t0 < maxs and not fp.settled(comp):
            await asyncio.sleep(0.05)
        await asyncio.sleep(0.3)

    def project(P):
        pose = fp.cam_pose()
        rel = [P[i] - pose['loc'][i] for i in range(3)]
        X = sum(rel[i] * pose['f'][i] for i in range(3)); Y = sum(rel[i] * pose['r'][i] for i in range(3)); Z = sum(rel[i] * pose['u'][i] for i in range(3))
        th = math.tan(math.radians(pose['fov']) / 2.0); tv = th * vs.y / vs.x
        return (Y / X) / th, (Z / X) / tv

    pawn.set_actor_location(V(hl.x - 180, hl.y, 92.15), False, True); await asyncio.sleep(0.5)
    await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'E'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 0.1})
    await asyncio.sleep(0.8)
    comp.call_method('ResetTurn'); comp.call_method('Snap'); await asyncio.sleep(0.4); await settle()
    for name, P in (('floor_12m', (-2400.0, 4000.0, 0.0)), ('floor_29m', (-3500.0, 4800.0, 0.0))):
        h = asyncio.ensure_future(call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'RightMouseButton'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 4.0}))
        await asyncio.sleep(0.3)
        for i in range(7):
            cx, cy = project(P)
            comp.set_editor_property('DebugCursorX', cx, NV); comp.set_editor_property('DebugCursorY', cy, NV)
            await asyncio.sleep(0.42)
        mz = hm.get_socket_location('muzzle')
        l = lc.get_world_location(); f = lc.get_forward_vector(); s = lc.get_world_scale(); half = s.x * 50.0
        mid = line.get_editor_property('LineMID')
        res['tests'][name] = {'line_visible': lc.is_visible(), 'dot_visible': dc.is_visible(), 'hit': bool(line.get_editor_property('bLineHit')),
                              'line_len_cm': round(2 * half, 1), 'start_off_muzzle_cm': round(((l - f * half) - mz).length(), 2),
                              'fade_on': mid.get_scalar_parameter_value('FadeOn'), 'fade_length_cm': round(mid.get_scalar_parameter_value('FadeLength'), 1),
                              'target_dist_cm': round((hn.get_editor_property('Target') - mz).length(), 1), 'pellet_range_cm': hn.get_editor_property('PelletRangeCm')}
        await h
except Exception:
    res['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(OUT + 'play_fade.json', 'w'), indent=1, default=str)
RESULT = res
