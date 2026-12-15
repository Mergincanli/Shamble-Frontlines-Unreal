# After the fixes. Bug 1: ground and first floor, four camera turns: facing, vision eye, aim point, a shot at the dummy, and whether
# anything visible stands between the camera and his chest. Bug 2: the back-wall spot, the left wall upstairs (turn 180), an inner wall
# between the camera and him (turn 90). Four captures.
import unreal, json, os, math, time, traceback, datetime, importlib.util
ROOT = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Saved/SeeThrough_1215/'
CAP = ROOT + 'captures/'
proj = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())
V = unreal.Vector
NV = unreal.PropertyAccessChangeNotifyMode.NEVER
HB = (4600.0, 6200.0, 1.0)
res = {'start': datetime.datetime.now().strftime('%H:%M:%S'), 'captures': [], 'bug1': [], 'bug2': {}}
started = False
lps = unreal.get_default_object(unreal.LevelEditorPlaySettings)
win_before = (lps.get_editor_property('new_window_width'), lps.get_editor_property('new_window_height'))

def W(lx, ly, lz):
    return V(HB[0] + lx, HB[1] + ly, HB[2] + lz)

try:
    lps.set_editor_property('new_window_width', 1920); lps.set_editor_property('new_window_height', 1080)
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
    weapon = pawn.get_editor_property('Weapon')
    vision = [c for c in pawn.get_components_by_class(unreal.ActorComponent) if c.get_name() == 'Vision'][0]
    dummy = [a for a in unreal.GameplayStatics.get_all_actors_of_class(gw, unreal.Actor) if a.get_actor_label() == 'Vision_Window'][0]
    st = unreal.GameplayStatics.get_all_actors_of_class(gw, unreal.load_asset('/Game/Shamble/Core/SeeThrough/BP_SeeThrough').generated_class())[0]
    pieces = list(st.get_editor_property('Pieces')); pmesh = list(st.get_editor_property('PMesh'))
    res['soldier_has_seethrough'] = None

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
        comp.set_editor_property('bTurnHeld', True, NV)
        await asyncio.sleep(0.12)
        comp.set_editor_property('DebugCursorX', x0 + delta, NV)
        await asyncio.sleep(0.12)
        comp.set_editor_property('bTurnHeld', False, NV)
        await asyncio.sleep(0.1)
        comp.set_editor_property('DebugCursorX', 0.0, NV)
        await settle()

    def project(P):
        pose = fp.cam_pose()
        rel = [P[i] - pose['loc'][i] for i in range(3)]
        X = sum(rel[i] * pose['f'][i] for i in range(3)); Y = sum(rel[i] * pose['r'][i] for i in range(3)); Z = sum(rel[i] * pose['u'][i] for i in range(3))
        th = math.tan(math.radians(pose['fov']) / 2.0); tv = th * vs.y / vs.x
        return (Y / X) / th, (Z / X) / tv

    async def shot(name):
        p = CAP + name + '.png'
        if os.path.exists(p): os.remove(p)
        unreal.SystemLibrary.execute_console_command(gw, 'HighResShot 1920x1080 filename="%s"' % p)
        last = -1
        for _ in range(150):
            await asyncio.sleep(0.1)
            if os.path.exists(p):
                s = os.path.getsize(p)
                if s == last and s > 0: break
                last = s
        res['captures'].append((name, os.path.exists(p), datetime.datetime.now().strftime('%H:%M:%S')))

    def blocked_view():
        # anything you can see between the camera and his chest? (the see-through's own visible-surface trace, from the camera)
        cl = unreal.GameplayStatics.get_player_camera_manager(gw, 0).get_camera_location()
        chest = pawn.get_actor_location() + V(0, 0, -2.15)
        dvec = chest - cl; dist = dvec.length(); dirv = dvec * (1.0 / dist)
        r = st.call_method('AimTrace', (cl, dirv, dist - 60.0, pawn))
        return bool(r[0]), [round(x) for x in r[1].to_tuple()] if r[0] else None

    async def aim_and_fire(floor_z, turn, capture=None):
        target = (HB[0] + 1150, HB[1] - 200, HB[2] + floor_z + 120)
        hold = asyncio.ensure_future(call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'RightMouseButton'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 4.6}))
        await asyncio.sleep(0.3)
        for i in range(7):
            cx, cy = project(target)
            comp.set_editor_property('DebugCursorX', cx, NV); comp.set_editor_property('DebugCursorY', cy, NV)
            await asyncio.sleep(0.42)
        pl = pawn.get_actor_location(); ap = pawn.get_editor_property('AimPoint')
        want = math.degrees(math.atan2(target[1] - pl.y, target[0] - pl.x)); yaw = pawn.get_actor_rotation().yaw
        try:
            eye = vision.call_method('GetEye'); eye_yaw = eye[1]
        except Exception as e:
            eye_yaw = None
        dl = dummy.get_actor_location()
        on_dummy = math.hypot(ap.x - dl.x, ap.y - dl.y) < 40 and dl.z < ap.z < dl.z + 185
        row = {'floor': st.get_editor_property('CurFloor'), 'turn': turn, 'cam_yaw': round(unreal.GameplayStatics.get_player_camera_manager(gw, 0).get_camera_rotation().yaw, 1),
               'soldier_yaw': round(yaw, 1), 'yaw_to_dummy': round(want, 1), 'facing_error': round((yaw - want + 540) % 360 - 180, 1),
               'eye_yaw_error': round((eye_yaw - want + 540) % 360 - 180, 1) if eye_yaw is not None else None,
               'aim_point': [round(x) for x in ap.to_tuple()], 'aim_on_dummy': on_dummy,
               'shot_target': [round(x) for x in weapon.get_editor_property('ShotTarget').to_tuple()],
               'something_visible_between_camera_and_chest': blocked_view(), 'dropped': sum(1 for d in st.get_editor_property('PDrop') if d > 0.99)}
        if capture:
            chest = pl + V(0, 0, 30)
            unreal.SystemLibrary.draw_debug_line(gw, chest, ap, unreal.LinearColor(1, 0, 1, 1), 20.0, 3.0)
            unreal.SystemLibrary.draw_debug_arrow(gw, chest, chest + pawn.get_actor_forward_vector() * 150.0, 40.0, unreal.LinearColor(1, 0.85, 0, 1), 20.0, 5.0)
            await asyncio.sleep(0.2)
            await shot(capture)
        row['aim_held_at_click'] = bool(comp.get_editor_property('bAimHeld')); row['bolt_busy_at_click'] = bool(weapon.get_editor_property('bBoltBusy'))
        dummy.call_method('StandUp')
        await asyncio.sleep(0.05)
        row['dummy_health_before'] = dummy.get_editor_property('Health')
        n0 = weapon.get_editor_property('ShotsFired')
        await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': 'LeftMouseButton'}, 'value': {'x': 1, 'y': 0, 'z': 0}}], 'durationSeconds': 0.05})
        await asyncio.sleep(0.3)
        hm = [c for c in weapon.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'HitMark'][0]
        row.update({'shots': weapon.get_editor_property('ShotsFired') - n0, 'dummy_health_after': dummy.get_editor_property('Health'),
                    'hit_mark': [round(x) for x in hm.get_world_location().to_tuple()]})
        await hold
        unreal.SystemLibrary.flush_persistent_debug_lines(gw)
        res['bug1'].append(row)

    # ---- bug 1: ground floor and first floor, four turns each
    for fz, ks in ((0.0, (3,)), (350.0, (2, 3))):
        pawn.set_actor_location(V(HB[0] + 800, HB[1] - 200, HB[2] + fz + 92.15), False, True)
        dummy.set_actor_location(W(1150, -200, fz), False, True)
        comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
        comp.call_method('ResetTurn'); comp.call_method('Snap')
        await asyncio.sleep(0.5); await settle()
        for k in range(1, 4):
            comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
            await turn_by(90.0)
            if k in ks:
                await aim_and_fire(fz, 90 * k, None)
    res['soldier_has_seethrough'] = pawn.get_editor_property('SeeThrough') is not None

    def wall_points(xs, ys, zs, inside):
        # points on a wall's inner face; the piece and mesh found by a short trace from inside the room
        out = []
        for x in xs:
            for y in ys:
                for z in zs:
                    P = V(x, y, z)
                    h = unreal.SystemLibrary.line_trace_single(gw, P + inside * 60.0, P - inside * 30.0, unreal.TraceTypeQuery.TRACE_TYPE_QUERY1, False, [pawn], unreal.DrawDebugTrace.NONE, True)
                    if not h: continue
                    t = h.to_tuple(); a = t[9]; cpt = t[10]
                    idx = pieces.index(a) if a in pieces else -1
                    out.append((t[5], idx, cpt))
        return out

    def count_cut(pts):
        n = sum(1 for p, i, c in pts if st.call_method('CircleCuts', (p, i, c)))
        return n

    async def spot(name, lx, ly, fz, turn, pts_fn, capture=None):
        comp.set_editor_property('DebugCursorX', 0.0, NV); comp.set_editor_property('DebugCursorY', 0.0, NV)
        pawn.set_actor_location(V(HB[0] + lx, HB[1] + ly, HB[2] + fz + 92.15), False, True)
        comp.call_method('ResetTurn'); comp.call_method('Snap')
        await asyncio.sleep(0.5); await settle()
        if turn:
            await turn_by(turn)
        await asyncio.sleep(0.3)
        pts = pts_fn()
        r = {'cam_yaw': round(unreal.GameplayStatics.get_player_camera_manager(gw, 0).get_camera_rotation().yaw, 1), 'floor': st.get_editor_property('CurFloor'),
             'room': st.get_editor_property('CurRoom'), 'points': len(pts), 'cut_switch_on': count_cut(pts),
             'something_visible_between_camera_and_chest': blocked_view(),
             'dropped': sorted(p.get_actor_label()[:4] + ('_' + p.get_actor_label()[17:] if p.get_actor_label().startswith('TEST_') else '') for p, d in zip(pieces, st.get_editor_property('PDrop')) if d > 0.99)}
        st.set_editor_property('CircleSkipsOuterWalls', False, NV); await asyncio.sleep(0.15)
        r['cut_switch_off'] = count_cut(pts)
        st.set_editor_property('CircleSkipsOuterWalls', True, NV); await asyncio.sleep(0.3)
        if capture:
            await shot(capture)
        res['bug2'][name] = r

    # ---- bug 2 spot A: back to the back wall (ground floor, west room), default turn. Points: back wall inner face above his head
    await spot('A_back_wall_ground', 480, -795, 0.0, 0, lambda: wall_points([HB[0] + 480 + d for d in range(-225, 226, 25)], [HB[1] - 800.0], [HB[2] + z for z in range(150, 341, 20)], V(0, 1, 0)), 'after_2_backwall_ground')
    # ---- spot B: first floor beside the left wall, camera turned 180 (the left wall beyond him). Points: left wall inner face
    await spot('B_left_wall_upstairs_turn180', 95, -560, 350.0, 180.0, lambda: wall_points([HB[0] + 40.0], [HB[1] - 560 + d for d in range(-225, 226, 25)], [HB[2] + 350 + z for z in range(150, 341, 20)], V(1, 0, 0)))
    # ---- spot C: inner wall W2 between the camera and him (ground floor, east room), turned 90. Points: W2's front face
    await spot('C_inner_wall_W2_turn90', 760, -100, 0.0, 90.0, lambda: wall_points([HB[0] + x for x in range(60, 431, 20)], [HB[1] - 240.0], [HB[2] + z for z in range(130, 341, 20)], V(0, -1, 0)), 'after_4_innerwall_turn90')
except Exception:
    res['error'] = traceback.format_exc()[-2000:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    lps.set_editor_property('new_window_width', win_before[0]); lps.set_editor_property('new_window_height', win_before[1])
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(ROOT + 'after2_results.json', 'w'), indent=1, default=str)
RESULT = res
