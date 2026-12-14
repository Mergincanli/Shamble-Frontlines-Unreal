# Carry stance solver, run inside the editor's Python during Play (see docs/WEAPON_AMK9.md).
# It turns a rifle placement ("butt at the right hip, muzzle up to his left") into the six
# Carry Stance values of ABP_Soldier_Rifle.
import math
import unreal

ML = unreal.MathLibrary
RTS = unreal.RelativeTransformSpace.RTS_COMPONENT


def bone(mesh, name):
    return mesh.get_socket_transform(name, RTS)


def measure(pawn, weapon):
    """Read the body's frame and the rifle's place in the hand. Call while he stands still."""
    mesh = pawn.mesh
    rmesh = [c for c in weapon.get_components_by_class(unreal.StaticMeshComponent) if c.get_name() == 'Mesh'][0]
    t_rifle = ML.make_relative_transform(rmesh.get_world_transform(), mesh.get_world_transform())
    m = {'spine': bone(mesh, 'spine_03'), 'hand_r': bone(mesh, 'hand_r'), 'hand_l': bone(mesh, 'hand_l'),
         'sh_r': bone(mesh, 'upperarm_r').translation, 'sh_l': bone(mesh, 'upperarm_l').translation,
         'foot': bone(mesh, 'foot_r').translation, 'ball': bone(mesh, 'ball_r').translation, 'rifle': t_rifle}
    return m


def frame(m):
    r = m['sh_r'] - m['sh_l']; r.z = 0.0; r = r.normal()
    up = unreal.Vector(0, 0, 1)
    f = up.cross(r)
    toes = m['ball'] - m['foot']
    if f.dot(toes) < 0:
        f = f * -1.0
    return r, f, up


def solve(m, k_rifle_in_hand, l_hand_on_rifle, butt_right=30.0, butt_fwd=12.0, butt_z=85.0, angle_up=38.0, angle_fwd=8.0,
          roll_deg=0.0, elbow_r=(40.0, -20.0, 105.0), elbow_l=(-45.0, -5.0, 110.0), butt_local=(-25.8, 0.0, -2.0)):
    r, f, up = frame(m)
    c = m['spine'].translation
    a = math.radians(angle_up); b = math.radians(angle_fwd)
    d = (r * (-math.cos(a) * math.cos(b)) + f * (math.cos(a) * math.sin(b)) + up * math.sin(a)).normal()
    u0 = (up - d * up.dot(d)).normal()
    side = d.cross(u0)
    rr = math.radians(roll_deg)
    u = (u0 * math.cos(rr) + side * math.sin(rr)).normal()
    rot = ML.make_rot_from_xz(d, u)
    butt = unreal.Vector(c.x, c.y, 0.0) + r * butt_right + f * butt_fwd + up * butt_z
    t_rifle = unreal.Transform(location=butt, rotation=rot, scale=unreal.Vector(1, 1, 1))
    origin = butt - ML.transform_direction(t_rifle, unreal.Vector(*butt_local))
    t_rifle = unreal.Transform(location=origin, rotation=rot, scale=unreal.Vector(1, 1, 1))
    t_hr = ML.compose_transforms(ML.invert_transform(k_rifle_in_hand), t_rifle)
    t_hl = ML.compose_transforms(l_hand_on_rifle, t_rifle)

    def pt(e):
        return unreal.Vector(c.x, c.y, 0.0) + r * e[0] + f * e[1] + up * e[2]
    return {'CarryRightHandPos': ML.inverse_transform_location(m['spine'], t_hr.translation),
            'CarryRightHandRot': t_hr.rotation.rotator(),
            'CarryLeftHandPos': ML.inverse_transform_location(t_hr, t_hl.translation),
            'CarryLeftHandRot': t_hl.rotation.rotator(),
            'CarryRightElbow': pt(elbow_r), 'CarryLeftElbow': pt(elbow_l)}, {'butt': butt, 'muzzle': ML.transform_location(t_rifle, unreal.Vector(86.4, 0, 8.4)), 'hand_r': t_hr.translation, 'hand_l': t_hl.translation}
