# Leaper, Part 2 in Play, no captures: BeginPlay checks, the Rig.json proof (nine samples), the hinge axes,
# the turret and gun signs. BP_Leaper's pose override (bPoseOverride, PoseFoot, PoseBody*) feeds ABP_Leaper and
# CR_Leaper; the solved bones are read in the mesh's space and each hinge angle is measured around the bone's own
# axis, relative to its parent and its rest pose, as Rig.json does.
import unreal, json, math, traceback, datetime
DOCS = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/docs/tools/leaper_1215/'
RIG = 'D:/ChetGTP/outputs/Vehicles/The Soviets/Leaper/Rig.json'
V = unreal.Vector
N = unreal.PropertyAccessChangeNotifyMode.NEVER
CS = unreal.RelativeTransformSpace.RTS_COMPONENT
PS = unreal.RelativeTransformSpace.RTS_PARENT_BONE_SPACE
LEGS = ['fl', 'fr', 'rl', 'rr']
REST = {'fl': (204.328, -325.0), 'fr': (204.328, 325.0), 'rl': (-204.328, -325.0), 'rr': (-204.328, 325.0)}
res = {'start': datetime.datetime.now().strftime('%H:%M:%S')}
started = False

def qmul(a, b):
    ax, ay, az, aw = a; bx, by, bz, bw = b
    return (aw * bx + ax * bw + ay * bz - az * by, aw * by - ax * bz + ay * bw + az * bx,
            aw * bz + ax * by - ay * bx + az * bw, aw * bw - ax * bx - ay * by - az * bz)
def qinv(a): return (-a[0], -a[1], -a[2], a[3])
def qrot(q, v):
    p = qmul(qmul(q, (v[0], v[1], v[2], 0.0)), qinv(q)); return (p[0], p[1], p[2])
def tq(t):
    q = t.rotation; return (q.x, q.y, q.z, q.w)

async def ticks(n):
    for _ in range(n):
        await asyncio.sleep(0.02)

# rest rotations of every leg bone relative to its parent, from the skeleton's reference pose
skel = unreal.load_asset('/Game/Shamble/Vehicles/Soviets/Leaper/SK_Leaper_Skeleton')
ref = unreal.AnimPoseExtensions.get_reference_pose(skel)
REST_LOCAL = {}
for l in LEGS:
    for part in ('yaw', 'upper', 'lower'):
        b = 'leg_%s_%s' % (l, part)
        REST_LOCAL[b] = tq(unreal.AnimPoseExtensions.get_bone_pose(ref, b, unreal.AnimPoseSpaces.LOCAL))
rig = json.load(open(RIG, encoding='utf-8'))
SAMPLES = {s['marker']: s for s in rig['locomotion_samples']}
WANT = ['Stand', 'Crouch', 'Air', 'Landing', 'Raised', 'Pitch +', 'Pitch \u2013', 'Roll +', 'Roll \u2013']
proof = json.load(open(DOCS + 'proof_frames.json', encoding='utf-8'))['frames']

try:
    await call_tool('EditorToolset.EditorAppToolset.StartPIE', options={'bSimulate': False, 'playMode': 'PlayMode_InEditorFloating', 'warmupSeconds': 3.0})
    started = True
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
    lcls = unreal.load_class(None, '/Game/Shamble/Vehicles/Soviets/Leaper/BP_Leaper.BP_Leaper_C')
    lp = [a for a in unreal.GameplayStatics.get_all_actors_of_class(w, lcls)][0]
    mesh = lp.get_editor_property('Mesh')
    hull = lp.get_editor_property('Hull')
    await ticks(10)

    # 1 BeginPlay: hull box on the body bone, eight leg capsules, feet planted
    caps = list(lp.get_editor_property('LegCapsules'))
    res['begin'] = {
        'actor': [round(c, 2) for c in lp.get_actor_location().to_tuple()], 'yaw': round(lp.get_actor_rotation().yaw, 2),
        'hull_parent': str(hull.get_attach_parent().get_name()) if hull.get_attach_parent() else None, 'hull_socket': str(hull.get_attach_socket_name()),
        'hull_world_scale': [round(c, 3) for c in hull.get_world_transform().scale3d.to_tuple()],
        'hull_centre_minus_body': [round(c, 2) for c in (hull.get_world_location() - mesh.get_socket_location('body')).to_tuple()],
        'hull_extent': [round(c, 1) for c in hull.get_scaled_box_extent().to_tuple()],
        'capsules': [(str(c.get_attach_socket_name()), round(c.get_scaled_capsule_radius(), 1), round(c.get_scaled_capsule_half_height(), 1),
                      str(c.get_collision_enabled()), str(c.get_collision_response_to_channel(unreal.CollisionChannel.ECC_VISIBILITY)),
                      str(c.get_collision_response_to_channel(unreal.CollisionChannel.ECC_PAWN))) for c in caps],
        'feet': [[round(c, 1) for c in f.to_tuple()] for f in lp.get_editor_property('FootWorld')],
        'tip_minus_foot_cm': [round((mesh.get_socket_location('leg_%s_tip' % l) - f).length(), 3) for l, f in zip(LEGS, lp.get_editor_property('FootWorld'))],
    }

    # 2 the proof
    def angles():
        out = {}
        for l in LEGS:
            row = {}
            for part in ('yaw', 'upper', 'lower'):
                b = 'leg_%s_%s' % (l, part)
                d = qmul(qinv(REST_LOCAL[b]), tq(mesh.get_socket_transform(b, PS)))
                if d[3] < 0: d = tuple(-c for c in d)
                s = math.sqrt(d[0] ** 2 + d[1] ** 2 + d[2] ** 2)
                ang = 2 * math.degrees(math.atan2(s, d[3]))
                axis = (d[0] / s, d[1] / s, d[2] / s) if s > 1e-9 else (1.0, 0.0, 0.0)
                row[part] = (ang if axis[0] >= 0 else -ang, axis)
            out[l] = row
        return out
    def tips(feet):
        return {l: round((mesh.get_socket_transform('leg_%s_tip' % l, CS).translation - f).length(), 3) for l, f in zip(LEGS, feet)}
    async def pose(feet, dz, pitch_ue, roll_ue):
        lp.set_editor_property('PoseFoot', feet, N)
        lp.set_editor_property('PoseBodyZ', dz, N)
        lp.set_editor_property('PoseBodyPitch', pitch_ue, N)
        lp.set_editor_property('PoseBodyRoll', roll_ue, N)
        lp.set_editor_property('bPoseOverride', True, N)
        await ticks(6)
        return angles(), tips(feet)
    proof_rows = {}
    worst = {l: 0.0 for l in LEGS}
    worst_rest_only = {l: 0.0 for l in LEGS}
    sign = {}
    for m in WANT:
        s = SAMPLES[m]
        feet = [V(REST[l][0], REST[l][1], s['control_z_m'][l] * 100.0) for l in LEGS]
        # Blender pitch + is nose down; Unreal's pitch + is nose up. Roll + is the left side up in both
        ang, tip = await pose(feet, s['body_z_delta_m'] * 100.0, -s['body_y_pitch_deg'], s['body_x_roll_deg'])
        row = {}
        for l in LEGS:
            want = (s['solved_leg_local_X_deg'][l + '_yaw'], s['solved_leg_local_X_deg'][l + '_upper'], s['solved_leg_local_X_deg'][l + '_lower'])
            got = tuple(ang[l][p][0] for p in ('yaw', 'upper', 'lower'))
            for p, g, wv in zip(('yaw', 'upper', 'lower'), got, want):
                if abs(wv) > 1.0:
                    sign.setdefault(l + '_' + p, set()).add('same' if g * wv > 0 else 'flipped')
            # Unreal's axes are Blender's mirrored (Y negated): a turn about a bone's X may read with the opposite sign
            diff = min(max(abs(-g - wv) for g, wv in zip(got, want)), max(abs(g - wv) for g, wv in zip(got, want)))
            row[l] = {'unreal': [round(g, 4) for g in got], 'rig_json': list(want), 'diff': round(diff, 4), 'tip_cm': tip[l],
                      'axes': {p: [round(c, 4) for c in ang[l][p][1]] for p in ('yaw', 'upper', 'lower')}}
            worst[l] = max(worst[l], diff)
            if m not in ('Air', 'Landing'):
                worst_rest_only[l] = max(worst_rest_only[l], diff)
        proof_rows[m] = row
    # Air and Landing again with the proof's own foot positions (Astra moved the feet outward there)
    for m, fr in (('Air', '33'), ('Landing', '49')):
        s = SAMPLES[m]
        feet = [V(proof[fr]['ik_foot_' + l][0] * 100.0, -proof[fr]['ik_foot_' + l][1] * 100.0, proof[fr]['ik_foot_' + l][2] * 100.0) for l in LEGS]
        ang, tip = await pose(feet, s['body_z_delta_m'] * 100.0, -s['body_y_pitch_deg'], s['body_x_roll_deg'])
        row = {}
        for l in LEGS:
            want = (s['solved_leg_local_X_deg'][l + '_yaw'], s['solved_leg_local_X_deg'][l + '_upper'], s['solved_leg_local_X_deg'][l + '_lower'])
            got = tuple(ang[l][p][0] for p in ('yaw', 'upper', 'lower'))
            row[l] = {'unreal': [round(g, 4) for g in got], 'rig_json': list(want), 'diff': round(min(max(abs(-g - wv) for g, wv in zip(got, want)), max(abs(g - wv) for g, wv in zip(got, want))), 4), 'tip_cm': tip[l]}
        proof_rows[m + ' (proof feet)'] = row
    res['proof'] = proof_rows
    res['proof_worst_per_leg'] = {l: round(v, 4) for l, v in worst.items()}
    res['proof_worst_per_leg_without_air_landing'] = {l: round(v, 4) for l, v in worst_rest_only.items()}
    res['proof_worst_with_proof_feet'] = {l: round(max(worst_rest_only[l], proof_rows['Air (proof feet)'][l]['diff'], proof_rows['Landing (proof feet)'][l]['diff']), 4) for l in LEGS}
    res['sign_vs_blender'] = {k: sorted(v) for k, v in sign.items()}

    # 3 hinge axes: a pose with every leg turned (front feet 100 cm forward, rear feet 100 cm back) and bent (crouch)
    feet = [V(REST[l][0] + (100.0 if l[0] == 'f' else -100.0), REST[l][1], 0.0) for l in LEGS]
    ang, tip = await pose(feet, -37.0, 0.0, 0.0)
    axes = {}
    for l in LEGS:
        for p in ('yaw', 'upper', 'lower'):
            b = 'leg_%s_%s' % (l, p)
            a_local = ang[l][p][1]
            # the same axis in the mesh's space, through the bone's current rotation
            a_cs = qrot(tq(mesh.get_socket_transform(b, CS)), a_local)
            axes[b] = {'angle': round(ang[l][p][0], 3), 'local_axis': [round(c, 4) for c in a_local], 'mesh_axis': [round(c, 3) for c in a_cs]}
    res['hinge_axes'] = axes
    res['hinge_pose_tips_cm'] = tip

    # 4 turret and gun, set from outside: which way is +
    lp.set_editor_property('bPoseOverride', False, N)
    await ticks(4)
    def gun():
        t = mesh.get_socket_transform('gun_pitch', CS)
        f = qrot(tq(t), (0.0, -1.0, 0.0))
        return [round(c, 4) for c in f], [round(c, 2) for c in mesh.get_socket_transform('muzzle_l', CS).translation.to_tuple()]
    res['gun_rest'] = gun()
    lp.set_editor_property('TurretYawDeg', 30.0, N); await ticks(4)
    res['turret_yaw_plus30'] = gun()
    lp.set_editor_property('TurretYawDeg', 0.0, N); lp.set_editor_property('GunPitchDeg', 20.0, N); await ticks(4)
    res['gun_pitch_plus20'] = gun()
    lp.set_editor_property('GunPitchDeg', 0.0, N); await ticks(4)
except Exception:
    res['error'] = traceback.format_exc()[-2000:]
finally:
    if started:
        try:
            await call_tool('EditorToolset.EditorAppToolset.StopPIE')
        except Exception:
            res['stop_error'] = traceback.format_exc()[-300:]
    res['end'] = datetime.datetime.now().strftime('%H:%M:%S')
    json.dump(res, open(DOCS + 'proof_results.json', 'w'), indent=1, default=str)
RESULT = res
