# Circle check at the two spots from the screenshots, no captures: points on the wall's inner face around and above him,
# cut or not by the circle (BP_SeeThrough.CircleCuts, the material's rule), with CircleSkipsOuterWalls on and off. Names what is cut.
import unreal, json, math, time, traceback, datetime, importlib.util
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/SeeThrough_1215/'
proj = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())
V = unreal.Vector
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
HB = (4600.0, 6200.0, 1.0)
res = {'start': datetime.datetime.now().strftime('%H:%M:%S')}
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
    st = unreal.GameplayStatics.get_all_actors_of_class(gw, unreal.load_asset('/Game/Shamble/Core/SeeThrough/BP_SeeThrough').generated_class())[0]
    pieces = list(st.get_editor_property('Pieces'))
    names = [p.get_name() for p in pieces]

    async def settle(maxs=5.0):
        t0 = time.time()
        while time.time() - t0 < maxs and not fp.settled(comp):
            await asyncio.sleep(0.05)
        await asyncio.sleep(0.3)

    async def turn_by(deg):
        delta = math.radians(deg) / (vs.x / 2.0 * rad_per_px)
        x0 = -delta / 2.0
        comp.set_editor_property('bTurnHeld', False, NV); comp.set_editor_property('DebugCursorX', x0, NV)
        await asyncio.sleep(0.12)
        comp.set_editor_property('bTurnHeld', True, NV); await asyncio.sleep(0.12)
        comp.set_editor_property('DebugCursorX', x0 + delta, NV); await asyncio.sleep(0.12)
        comp.set_editor_property('bTurnHeld', False, NV); await asyncio.sleep(0.1)
        comp.set_editor_property('DebugCursorX', 0.0, NV)
        await settle()

    def pts(xs, ys, zs, inside):
        out = []
        for x in xs:
            for y in ys:
                for z in zs:
                    P = V(x, y, z)
                    h = unreal.SystemLibrary.line_trace_single(gw, P + inside * 50.0, P - inside * 30.0, unreal.TraceTypeQuery.TRACE_TYPE_QUERY1, False, [pawn], unreal.DrawDebugTrace.NONE, True)
                    if not h: continue
                    t = h.to_tuple(); a = t[9]
                    idx = names.index(a.get_name()) if a and a.get_name() in names else -1
                    out.append((t[5], idx, t[10], a.get_actor_label() if a else None))
        return out

    def check(points):
        cut = [(lab, [round(v) for v in p.to_tuple()]) for p, i, c, lab in points if st.call_method('CircleCuts', (p, i, c))]
        return len(cut), sorted(set(l for l, _ in cut))

    async def spot(name, lx, ly, fz, turn, mk):
        pawn.set_actor_location(V(HB[0] + lx, HB[1] + ly, HB[2] + fz + 92.15), False, True)
        comp.call_method('ResetTurn'); comp.call_method('Snap')
        await asyncio.sleep(0.5); await settle()
        if turn: await turn_by(turn)
        await asyncio.sleep(0.3)
        P = mk()
        r = {'cam_yaw': round(unreal.GameplayStatics.get_player_camera_manager(gw, 0).get_camera_rotation().yaw, 1), 'floor': st.get_editor_property('CurFloor'),
             'points_on_wall': len(P), 'hit_labels': sorted(set(l for _, _, _, l in P))}
        r['switch_on'] = check(P)
        st.set_editor_property('CircleSkipsOuterWalls', False, NV); await asyncio.sleep(0.2)
        r['switch_off'] = check(P)
        st.set_editor_property('CircleSkipsOuterWalls', True, NV); await asyncio.sleep(0.2)
        res[name] = r

    # A: back to the back wall, ground floor, default turn: inner face of the back wall (house-local y -840), 2.25 m either side, 150..340 cm up
    await spot('A_back_wall_ground', 480, -795, 0.0, 0, lambda: pts([HB[0] + 480 + d for d in range(-225, 226, 25)], [HB[1] - 840.0], [HB[2] + z for z in range(150, 341, 20)], V(0, 1, 0)))
    # B: beside the left wall upstairs, camera turned 180 (left wall beyond him): inner face of the left wall (house-local x 40)
    await spot('B_left_wall_upstairs_turn180', 95, -560, 350.0, 180.0, lambda: pts([HB[0] + 40.0], [HB[1] - 560 + d for d in range(-225, 226, 25)], [HB[2] + 350 + z for z in range(150, 341, 20)], V(1, 0, 0)))
except Exception:
    res['error'] = traceback.format_exc()[-1500:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(ROOT + 'spots_results.json', 'w'), indent=1, default=str)
RESULT = res
