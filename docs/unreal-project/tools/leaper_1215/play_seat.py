# Leaper, Part 2 in Play, no captures: the driver's seat (E in and out, W/S/A/D through the real keys, the camera
# on the hidden soldier, his vision from the cabin), what the hull and the legs block (shots, sight, soldiers, the
# Hornet), and the debug key L.
import unreal, json, math, traceback, datetime
DOCS = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/docs/tools/leaper_1215/'
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
res = {'start': datetime.datetime.now().strftime('%H:%M:%S')}
started = False
def r3(v): return [round(c, 1) for c in v.to_tuple()]

async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)
async def press(keys, dur=0.05):
    return await call_tool('InputToolset.InputToolset.ApplyInput', request={'entries': [{'key': {'keyName': k}, 'value': {'x': 1, 'y': 0, 'z': 0}} for k in keys], 'durationSeconds': dur})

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
    lp = [a for a in unreal.GameplayStatics.get_all_actors_of_class(w, unreal.load_class(None, '/Game/Shamble/Vehicles/Soviets/Leaper/BP_Leaper.BP_Leaper_C'))][0]
    mesh = lp.get_editor_property('Mesh'); hull = lp.get_editor_property('Hull'); eye = lp.get_editor_property('VisionEye')
    hornet = [a for a in unreal.GameplayStatics.get_all_actors_of_class(w, unreal.load_class(None, '/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet.BP_Hornet_C'))][0]
    dcls = unreal.load_class(None, '/Game/Shamble/Core/Targets/BP_TargetDummy.BP_TargetDummy_C') if unreal.EditorAssetLibrary.does_asset_exist('/Game/Shamble/Core/Targets/BP_TargetDummy') else None
    dummies = [a for a in unreal.GameplayStatics.get_all_actors_of_class(w, unreal.Actor.static_class()) if a.get_class().get_name() == 'BP_TargetDummy_C']
    await ticks(10)
    L = lp.get_actor_location()
    res['leaper'] = {'loc': r3(L), 'yaw': round(lp.get_actor_rotation().yaw, 1), 'tags': [str(t) for t in lp.tags]}

    # 1 sight, with the vision rule's own eye-line test (PointSeen: the straight line, else up or down then across):
    #   an eye 12 m south of the Leaper's middle, 165 cm up; a head (165 cm) and a chest (125 cm) 12 m north of it,
    #   behind the hull, and the same 12 m off to the side
    e = V(L.x, L.y - 1200, 165.0)
    res['sight'] = {'eye': r3(e),
                    'head_behind_hull_seen': vc.call_method('PointSeen', (e, V(L.x, L.y + 1200, 165.0))),
                    'chest_behind_hull_seen': vc.call_method('PointSeen', (e, V(L.x, L.y + 1200, 125.0))),
                    'head_off_to_the_side_seen': vc.call_method('PointSeen', (e, V(L.x - 1200, L.y + 1200, 165.0))),
                    'leaper_on_pass_through_list': lp in list(vc.get_editor_property('IgnoreActors'))}
    # 2 shots: Visibility lines (the rifle's channel) at the hull, at a leg, and under the hull between the legs
    def shot(a, b):
        hit = unreal.SystemLibrary.line_trace_single(w, a, b, unreal.TraceTypeQuery.TRACE_TYPE_QUERY1, False, [], unreal.DrawDebugTrace.NONE, True)
        if hit is None:
            return None
        t = hit.to_tuple()
        return {'blocking': t[0], 'actor': t[9].get_name() if t[9] else None, 'component': t[10].get_name() if t[10] else None, 'at': r3(t[4])} if t[0] else None
    body = mesh.get_socket_location('body')
    knee = mesh.get_socket_location('leg_fl_lower'); hip = mesh.get_socket_location('leg_fl_yaw'); tip = mesh.get_socket_location('leg_fl_tip')
    upper_mid = (knee + hip) * 0.5; blade_mid = (knee + tip) * 0.5
    res['shots'] = {
        'at_hull': shot(V(body.x + 1500, body.y, body.z + 60), V(body.x, body.y, body.z + 60)),
        'at_upper_leg_fl': shot(upper_mid + V(0, 0, 1000), upper_mid),
        'at_blade_fl': shot(V(blade_mid.x + 400, blade_mid.y, blade_mid.z), blade_mid),
        'under_hull_between_legs': shot(V(L.x + 500, L.y, L.z + 50), V(L.x - 500, L.y, L.z + 50)),
    }
    res['shots']['under_hull_between_legs_note'] = 'a level line 50 cm up across the Leaper, between its front and rear legs'

    # 3 soldiers and vehicles: the soldier swept toward the hull's side, then into a blade; the Hornet swept toward the hull
    p0 = pawn.get_actor_location()
    pawn.set_actor_location(V(L.x + 700, L.y, 92.15), False, True); await ticks(2)
    hr = pawn.set_actor_location(V(L.x, L.y, 92.15), True, False); await ticks(2)
    res['soldier_into_hull'] = {'stopped_at': r3(pawn.get_actor_location()), 'hull_side_x': round(L.x + 150, 1)}
    bl = mesh.get_socket_location('leg_fl_tip')
    pawn.set_actor_location(V(bl.x + 300, bl.y, 92.15), False, True); await ticks(2)
    pawn.set_actor_location(V(bl.x - 150, bl.y, 92.15), True, False); await ticks(2)
    res['soldier_through_blade'] = {'from_x': round(bl.x + 300, 1), 'to_x': round(bl.x - 150, 1), 'ended_x': round(pawn.get_actor_location().x, 1)}
    hk = hornet.get_actor_location()
    hornet.set_actor_location(V(L.x - 800, L.y, hk.z), False, True); await ticks(2)
    hornet.set_actor_location(V(L.x, L.y, hk.z), True, False); await ticks(2)
    res['hornet_into_hull'] = {'stopped_at': r3(hornet.get_actor_location()), 'hull_side_x': round(L.x - 150, 1)}
    hornet.set_actor_location(hk, False, True)

    # 4 in: the soldier 3.8 m from the Leaper's middle, on its left (east) side, presses E
    pawn.set_actor_location(V(L.x + 380, L.y, 92.15), False, True); await ticks(10)
    weapon = pawn.get_editor_property('Weapon')
    await press(['E']); await ticks(10)
    res['enter'] = {'driven': lp.get_editor_property('bDriven'), 'rider': lp.get_editor_property('Rider').get_name() if lp.get_editor_property('Rider') else None,
                    'soldier_hidden': pawn.get_editor_property('hidden'), 'attached_to': pawn.get_attach_parent_actor().get_name() if pawn.get_attach_parent_actor() else None,
                    'soldier_minus_leaper': r3(pawn.get_actor_location() - lp.get_actor_location()), 'soldier_weapon': str(pawn.get_editor_property('Weapon')),
                    'rifle_hidden': weapon.get_editor_property('hidden') if weapon else None, 'eye_source': str(vc.get_editor_property('EyeSource').get_name()) if vc.get_editor_property('EyeSource') else None,
                    'leaper_in_ignore': lp in list(vc.get_editor_property('IgnoreActors'))}
    ge = vc.call_method('GetEye')
    res['enter']['vision_eye'] = [r3(ge[0]), round(ge[1], 1)] if isinstance(ge, tuple) else str(ge)
    res['enter']['vision_eye_component'] = [r3(eye.get_world_location()), round(eye.get_world_rotation().yaw, 1)]
    res['enter']['controller_pawn_is_soldier'] = unreal.GameplayStatics.get_player_controller(w, 0).get_controlled_pawn() == pawn
    # his own sight passes through his Leaper: a head 15 m ahead, seen from the cabin
    fwd = lp.get_actor_forward_vector(); ce = eye.get_world_location()
    res['enter']['head_15m_ahead_seen_from_cabin'] = vc.call_method('PointSeen', (ce, V(ce.x + fwd.x * 1500, ce.y + fwd.y * 1500, 165.0)))

    # 5 drive with the real keys: W 2 s, then D 1 s, A 1 s, S 1 s
    async def hold(keys, dur):
        a = lp.get_actor_location(); y0 = lp.get_actor_rotation().yaw
        await press(keys, dur); await ticks(3)
        b = lp.get_actor_location()
        return {'keys': keys, 'moved_cm': round((b - a).length(), 1), 'turned_deg': round(unreal.MathLibrary.normalize_axis(lp.get_actor_rotation().yaw - y0), 1),
                'soldier_minus_leaper': r3(pawn.get_actor_location() - b), 'speed_now': round(lp.get_editor_property('SpeedNow'), 1)}
    res['drive'] = [await hold(['W'], 2.0), await hold(['D'], 1.0), await hold(['A'], 1.0), await hold(['S'], 1.0)]

    # 6 debug key L, twice
    await press(['L']); await ticks(5)
    on = lp.get_editor_property('bDebugView')
    await press(['L']); await ticks(5)
    res['debug_key'] = {'after_first_L': on, 'after_second_L': lp.get_editor_property('bDebugView')}

    # 7 out
    await ticks(30)
    await press(['E']); await ticks(10)
    res['exit'] = {'driven': lp.get_editor_property('bDriven'), 'attached_to': pawn.get_attach_parent_actor().get_name() if pawn.get_attach_parent_actor() else None,
                   'soldier_loc': r3(pawn.get_actor_location()), 'leaper_loc': r3(lp.get_actor_location()), 'leaper_yaw': round(lp.get_actor_rotation().yaw, 1),
                   'soldier_hidden': pawn.get_editor_property('hidden'), 'weapon': str(pawn.get_editor_property('Weapon').get_name()) if pawn.get_editor_property('Weapon') else None,
                   'eye_source': str(vc.get_editor_property('EyeSource')), 'leaper_in_ignore': lp in list(vc.get_editor_property('IgnoreActors')),
                   'movement_mode': str(pawn.get_editor_property('character_movement').get_editor_property('movement_mode'))}
    sl = pawn.get_actor_location(); ll = lp.get_actor_location()
    res['exit']['distance_from_middle_cm'] = round(math.hypot(sl.x - ll.x, sl.y - ll.y), 1)
except Exception:
    res['error'] = traceback.format_exc()[-2000:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(DOCS + 'seat_results.json', 'w'), indent=1, default=str)
RESULT = res
