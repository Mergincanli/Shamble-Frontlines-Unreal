# Play check of the reorganised Gym: the soldier at the dressed street front (E7) and at the museum's flora / street props rows,
# default camera; the Hornet at its new spot (enter range check only). Two captures.
import unreal, json, os, math, time, traceback, datetime, importlib.util
OUT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/Gym_1215/'
proj = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())
V = unreal.Vector
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
res = {'start': datetime.datetime.now().strftime('%H:%M:%S'), 'captures': []}
started = False
try:
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    spec = importlib.util.spec_from_file_location('fp_tools', proj + 'docs/tools/fp_tools.py')
    fp = importlib.util.module_from_spec(spec); spec.loader.exec_module(fp)
    gw, pc, pawn, comp, cam = fp.game()
    comp.set_editor_property('bDebugCursorOverride', True, NV)
    comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
    res['spawn'] = [round(v) for v in pawn.get_actor_location().to_tuple()]

    async def settle(maxs=5.0):
        t0 = time.time()
        while time.time() - t0 < maxs and not fp.settled(comp):
            await asyncio.sleep(0.05)
        await asyncio.sleep(0.4)

    async def shot(name):
        p = OUT + name + '.png'
        if os.path.exists(p): os.remove(p)
        unreal.SystemLibrary.execute_console_command(gw, 'HighResShot 1920x1080 filename="%s"' % p)
        last = -1
        for _ in range(150):
            await asyncio.sleep(0.1)
            if os.path.exists(p):
                s = os.path.getsize(p)
                if s == last and s > 0: break
                last = s
        res['captures'].append((name, os.path.exists(p)))

    for name, x, y in (('play_E7_dressed_front', -4600.0, 7450.0), ('play_museum_flora_street', -1200.0, -6400.0)):
        pawn.set_actor_location(V(x, y, 92.15), False, True)
        comp.call_method('ResetTurn'); comp.call_method('Snap')
        await asyncio.sleep(0.5); await settle()
        unreal.SystemLibrary.execute_console_command(gw, 'r.Streaming.FullyLoadUsedTextures')
        await asyncio.sleep(1.5)
        res[name] = [round(v) for v in pawn.get_actor_location().to_tuple()]
        await shot(name)
    hs = [a for a in unreal.GameplayStatics.get_all_actors_of_class(gw, unreal.Actor) if a.get_actor_label() == 'Hornet_Test']
    if hs:
        h = hs[0]
        res['hornet'] = [round(v) for v in h.get_actor_location().to_tuple()]
        pawn.set_actor_location(h.get_actor_location() + V(-180, 0, -48.85), False, True)
        await asyncio.sleep(0.6)
        await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'E'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 0.1})
        await asyncio.sleep(0.6)
        res['hornet_ridden'] = bool(pawn.get_attach_parent_actor() == h) if pawn.get_attach_parent_actor() else False
except Exception:
    res['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(OUT + 'play_gym_results.json', 'w'), indent=1, default=str)
RESULT = res
