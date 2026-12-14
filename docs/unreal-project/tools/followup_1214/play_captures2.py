# Parts 2 and 3: after Variation Hue = 0 and the two houses raised by 1 cm.
# Two captures from last night's spots (docs/tools/quarter/play_captures.py, PLAN entries houseB_turn000_corner and
# houseA_turn000_street), each followed by a trace map of the same pose. The pose is checked against last night's
# result file before the capture; a capture is skipped if it differs.
import unreal, json, os, time, asyncio, math, traceback, importlib.util
import numpy as np

out = {'clock': time.strftime('%H:%M:%S'), 'shots': []}
proj = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())
d = proj + 'Saved/FollowUp_1214/'
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
W, H, STEP = 3840, 2160, 8
PLAN = [
    ('houseB_turn000_corner', (4543.0, 6257.0), [3022, 9376, 2452], -64.0),
    ('houseA_turn000_street', (1100.0, 3400.0), [-421, 6519, 2452], -64.0),
]
ps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
win0 = (ps.get_editor_property('new_window_width'), ps.get_editor_property('new_window_height'))
out['play_window_found'] = win0

started = False
try:
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    spec = importlib.util.spec_from_file_location('fp_tools', proj + 'docs/tools/fp_tools.py')
    fp = importlib.util.module_from_spec(spec); spec.loader.exec_module(fp)
    spec2 = importlib.util.spec_from_file_location('fu_tools', d + 'fu_tools.py')
    fu = importlib.util.module_from_spec(spec2); spec2.loader.exec_module(fu)
    gw, pc, pawn, comp, cam = fp.game()
    comp.set_editor_property('bDebugCursorOverride', True, NV)
    comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
    comp.set_editor_property('bTurnHeld', False, NV); comp.set_editor_property('bAimHeld', False, NV)
    vs = unreal.WidgetLayoutLibrary.get_viewport_size(gw)
    out['viewport'] = [vs.x, vs.y]
    await asyncio.sleep(1.0)
    sun = unreal.GameplayStatics.get_all_actors_of_class(gw, unreal.DirectionalLight)[0]
    fw = sun.get_actor_forward_vector()
    to_sun = (-fw.x, -fw.y, -fw.z)
    out['to_sun'] = [round(v, 4) for v in to_sun]
    weapon = pawn.get_editor_property('Weapon')
    ignore = [pawn] + ([weapon] if weapon else [])
    # the houses as Play holds them
    hz = {}
    for a in unreal.GameplayStatics.get_all_actors_of_class(gw, unreal.Actor):
        if a.get_actor_label() in ('House_A', 'House_B'):
            hz[a.get_actor_label()] = round(a.get_actor_location().z, 3)
    out['house_z_in_play'] = hz

    async def settle(maxs=8.0):
        t0 = time.time()
        while time.time() - t0 < maxs and not fp.settled(comp):
            await asyncio.sleep(0.05)
        await asyncio.sleep(0.3)

    for name, xy, cam_old, yaw_old in PLAN:
        rec = {'name': name}
        pawn.set_actor_location(unreal.Vector(xy[0], xy[1], 92.15), False, True)
        comp.call_method('ResetTurn'); comp.call_method('Snap')
        comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
        await asyncio.sleep(0.8); await settle()
        comp.call_method('Snap')
        await asyncio.sleep(0.5); await settle()
        tw = time.time()
        while time.time() - tw < 12.0 and max(abs(fp.cam_pose()['loc'][k] - cam_old[k]) for k in range(3)) > 1.0:
            await asyncio.sleep(0.25)
        rec['waited_for_camera_s'] = round(time.time() - tw, 2)
        await asyncio.sleep(1.0); await settle()
        pose = fp.cam_pose()
        rec.update({'turn': round(pose['turn_deg'], 3), 'pawn': [round(v, 1) for v in pose['pawn']], 'cam': [round(v, 2) for v in pose['loc']],
                    'rot': [round(v, 3) for v in pose['rot']], 'fov': round(pose['fov'], 4)})
        dcam = max(abs(pose['loc'][k] - cam_old[k]) for k in range(3))
        rec['cam_vs_last_night_cm'] = round(dcam, 2)
        if dcam > 1.0 or abs(pose['rot'][1] - yaw_old) > 0.06 or abs(pose['turn_deg']) > 0.01:
            rec['skipped'] = 'pose differs from last night'
            out['shots'].append(rec)
            continue
        f = d + name + '_after.png'
        if os.path.exists(f):
            os.remove(f)
        fp.cc('HighResShot %dx%d filename="%s"' % (W, H, f))
        t0 = time.time(); last = -1; same = 0
        while time.time() - t0 < 30:
            await asyncio.sleep(0.25)
            if os.path.exists(f):
                s = os.path.getsize(f)
                same = same + 1 if (s == last and s > 0) else 0
                last = s
                if same >= 3:
                    break
        rec['file_bytes'] = last
        await asyncio.sleep(0.5)
        pose2 = fp.cam_pose()
        rec['cam_moved_during_capture_cm'] = round(max(abs(pose2['loc'][k] - pose['loc'][k]) for k in range(3)), 3)
        # soldier and rifle on screen, to leave out
        boxes = []
        for a in ignore:
            o, e = a.get_actor_bounds(False)
            boxes.append(fu.project_box(pose, W, H, (o.x - e.x, o.y - e.y, o.z - e.z), (o.x + e.x, o.y + e.y, o.z + e.z)))
        rec['soldier_box_px'] = [[round(v) for v in b] for b in boxes]
        t1 = time.time()
        m = await fu.trace_map(gw, pose, W, H, STEP, ignore, to_sun, only_prefix=('A0', 'B0', 'B1', 'A1'))
        rec['trace_s'] = round(time.time() - t1, 1)
        rec['actors_seen'] = len(m['names'])
        np.savez_compressed(d + name + '_map.npz', ids=m['ids'], nrm=m['nrm'], pts=m['pts'], lit=m['lit'])
        json.dump({'names': m['names'], 'step': STEP, 'W': W, 'H': H, 'pose': pose, 'soldier_boxes': boxes, 'to_sun': to_sun},
                  open(d + name + '_map.json', 'w'), indent=0)
        out['shots'].append(rec)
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
out['clock_end'] = time.strftime('%H:%M:%S')
json.dump(out, open(d + 'play_captures2.json', 'w'), indent=1)
RESULT = json.dumps(out)
