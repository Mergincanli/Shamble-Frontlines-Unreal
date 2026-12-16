# Leaper, Part 2: builds CR_Leaper's Forward Solve. Same steps as solve_check.py (checked against Rig.json):
#   body: height, pitch, roll  ->  per leg (function SolveLeg): yaw about the hull's up axis, then the two-bone solve
#   (knee up) in the leg's plane, with the limits; out of reach is pulled back in  ->  turret_yaw and gun_pitch from outside.
# Rest geometry (lengths, rest angles, outward direction) is read from SK_Leaper_Skeleton's reference pose.
import unreal, math, json
F = '/Game/Shamble/Vehicles/Soviets/Leaper'
bp = unreal.load_asset(F + '/CR_Leaper')
out = {'errors': []}
def S(n): return getattr(unreal, n).static_struct().get_path_name()
GLOBAL = 'GlobalSpace'
def key(b): return '(Type=Bone,Name="%s")' % b
def vec(x, y, z): return '(X=%.6f,Y=%.6f,Z=%.6f)' % (x, y, z)

# ---------------------------------------------------------------- rest geometry, component space (cm)
skel = unreal.load_asset(F + '/SK_Leaper_Skeleton')
pose = unreal.AnimPoseExtensions.get_reference_pose(skel)
def P(b):
    t = unreal.AnimPoseExtensions.get_bone_pose(pose, b, unreal.AnimPoseSpaces.WORLD).translation
    return (t.x, t.y, t.z)
LEGS = ['fl', 'fr', 'rl', 'rr']
geo = {}
for l in LEGS:
    H = P('leg_%s_yaw' % l); K = P('leg_%s_lower' % l); T = P('leg_%s_tip' % l)
    hx, hy = T[0] - H[0], T[1] - H[1]; hl = math.hypot(hx, hy)
    d0 = (hx / hl, hy / hl, 0.0)
    def pl(a, b):   # in-plane (outward, up) of b - a
        return ((b[0] - a[0]) * d0[0] + (b[1] - a[1]) * d0[1], b[2] - a[2])
    u1, w1 = pl(H, K); u2, w2 = pl(K, T)
    L1 = math.dist(H, K); L2 = math.dist(K, T)
    a1 = math.atan2(w1, u1); a2 = math.atan2(w2, u2)
    geo[l] = dict(d0=d0, L1=L1, L2=L2, a1=a1, rel=a2 - a1, dmin=abs(L1 - L2) + 1.0, dmax=L1 + L2 - 1.0, rest_tip=T)
out['geo'] = {l: {k: (round(v, 5) if isinstance(v, float) else [round(c, 5) for c in v]) for k, v in g.items()} for l, g in geo.items()}

# ---------------------------------------------------------------- variables
VARS = [  # name, cpp type, default, category, tooltip
    ('LegYawLimitDeg', 'float', '40.0', 'Tuning', 'Leg yaw limit each way from rest.'),
    ('UpperUpLimitDeg', 'float', '46.0', 'Tuning', 'Upper leg limit up from rest.'),
    ('UpperDownLimitDeg', 'float', '38.0', 'Tuning', 'Upper leg limit down from rest.'),
    ('BladeOutLimitDeg', 'float', '50.0', 'Tuning', 'Blade (lower leg) limit out from rest.'),
    ('BladeInLimitDeg', 'float', '10.0', 'Tuning', 'Blade limit folded in from rest.'),
]
have = [str(n) for n in bp.get_member_variables()] if hasattr(bp, 'get_member_variables') else []
for name, cpp, default, cat, tip in VARS:
    try:
        if name not in [str(v.name) if hasattr(v, 'name') else str(v) for v in bp.get_member_variables()]:
            bp.add_member_variable(name, cpp, True, False, default)
        try: bp.set_blueprint_variable_category(name, cat)
        except Exception as e: out['errors'].append('cat %s: %s' % (name, str(e)[:80]))
        try: bp.set_blueprint_variable_tooltip(name, tip)
        except Exception: pass
    except Exception as e:
        out['errors'].append('var %s: %s' % (name, str(e)[:120]))

# ---------------------------------------------------------------- graph helpers
for old in ['FootFL', 'FootFR', 'FootRL', 'FootRR', 'BodyZ', 'BodyPitch', 'BodyRoll', 'TurretYaw', 'GunPitch']:
    try: bp.remove_member_variable(old)
    except Exception: pass
VTYPE = {n: c for n, c, d, cat, tip in VARS}
class G:
    def __init__(self, c): self.c = c
    def n(self, struct, name, x, y):
        r = self.c.add_unit_node_from_struct_path(S(struct), 'Execute', unreal.Vector2D(x, y), name)
        if r is None: out['errors'].append('node %s %s' % (struct, name))
        return name
    def l(self, a, b):
        if not self.c.add_link(a, b): out['errors'].append('link %s -> %s' % (a, b))
    def get(self, var, pin, x, y):
        cpp = VTYPE[var]
        nm = 'Get_%s_%d_%d' % (var, int(x), int(y))
        if cpp.startswith('/Script/'):
            r = self.c.add_variable_node_from_object_path(var, 'FVector', cpp, True, '', unreal.Vector2D(x, y), nm)
        else:
            r = self.c.add_variable_node(var, cpp, None, True, '', unreal.Vector2D(x, y), nm)
        if r is None: out['errors'].append('getter %s' % var); return
        self.l(nm + '.Value', pin)
    def v(self, pin, value):
        if not self.c.set_pin_default_value(pin, value, True): out['errors'].append('value %s = %s' % (pin, value))

# ---------------------------------------------------------------- function SolveLeg
bp.set_auto_vm_recompile(False)   # no recompiles while the graphs are half built; one at the end
_mc = bp.get_controller_by_name('RigVMModel')   # clear the main graph first: it holds references to the old function
for nd in list(_mc.get_graph().get_nodes()):
    _mc.remove_node_by_name(nd.get_name())
lib = bp.get_or_create_local_function_library()
lc = bp.get_or_create_controller(lib)
fn = lib.find_function('SolveLeg') if hasattr(lib, 'find_function') else None
if fn is not None:
    lc.remove_function_from_library('SolveLeg')
fn = lc.add_function_to_library('SolveLeg', True, unreal.Vector2D(0, 0))
fc = bp.get_or_create_controller(fn.get_contained_graph())
D = unreal.RigVMPinDirection.INPUT
for nm, cpp, path, dv in [
        ('YawBone', 'FRigElementKey', '/Script/ControlRig.RigElementKey', key('None')),
        ('UpperBone', 'FRigElementKey', '/Script/ControlRig.RigElementKey', key('None')),
        ('LowerBone', 'FRigElementKey', '/Script/ControlRig.RigElementKey', key('None')),
        ('TipBone', 'FRigElementKey', '/Script/ControlRig.RigElementKey', key('None')),
        ('Target', 'FVector', '/Script/CoreUObject.Vector', vec(0, 0, 0)),
        ('BodyQuat', 'FQuat', '/Script/CoreUObject.Quat', '(X=0.0,Y=0.0,Z=0.0,W=1.0)'),
        ('Up', 'FVector', '/Script/CoreUObject.Vector', vec(0, 0, 1)),
        ('RestOut', 'FVector', '/Script/CoreUObject.Vector', vec(1, 0, 0)),
        ('UpperLength', 'double', '', '175.0'), ('LowerLength', 'double', '', '275.0'),
        ('UpperRestAngle', 'double', '', '0.0'), ('BladeRestAngle', 'double', '', '0.0'),
        ('ReachMin', 'double', '', '100.0'), ('ReachMax', 'double', '', '450.0'),
        ('YawLimitDeg', 'double', '', '40.0'), ('UpperUpDeg', 'double', '', '46.0'), ('UpperDownDeg', 'double', '', '38.0'),
        ('BladeOutDeg', 'double', '', '50.0'), ('BladeInDeg', 'double', '', '10.0')]:
    r = fc.add_exposed_pin(nm, D, cpp, path, dv)
    if not r: out['errors'].append('exposed %s' % nm)
f = G(fc)
E = 'Entry'
x = 200
# yaw: about the hull's up axis, from the rest outward direction to the target's direction, within the limit
f.n('RigUnit_GetTransform', 'GetYaw', x, 0); f.l(E + '.YawBone', 'GetYaw.Item'); f.v('GetYaw.Space', GLOBAL)
f.n('RigVMFunction_MathQuaternionRotateVector', 'RestOutNow', x, 300); f.l(E + '.BodyQuat', 'RestOutNow.Transform'); f.l(E + '.RestOut', 'RestOutNow.Vector')
f.n('RigVMFunction_MathVectorSub', 'ToTarget', x + 300, 0); f.l(E + '.Target', 'ToTarget.A'); f.l('GetYaw.Transform.Translation', 'ToTarget.B')
f.n('RigVMFunction_MathVectorDot', 'TargetUp', x + 600, 0); f.l('ToTarget.Result', 'TargetUp.A'); f.l(E + '.Up', 'TargetUp.B')
f.n('RigVMFunction_MathVectorScale', 'UpPart', x + 900, 0); f.l(E + '.Up', 'UpPart.Value'); f.l('TargetUp.Result', 'UpPart.Factor')
f.n('RigVMFunction_MathVectorSub', 'Flat', x + 1200, 0); f.l('ToTarget.Result', 'Flat.A'); f.l('UpPart.Result', 'Flat.B')
f.n('RigVMFunction_MathVectorCross', 'YawCross', x + 1500, 0); f.l('RestOutNow.Result', 'YawCross.A'); f.l('Flat.Result', 'YawCross.B')
f.n('RigVMFunction_MathVectorDot', 'YawSin', x + 1800, 0); f.l('YawCross.Result', 'YawSin.A'); f.l(E + '.Up', 'YawSin.B')
f.n('RigVMFunction_MathVectorDot', 'YawCos', x + 1800, 200); f.l('RestOutNow.Result', 'YawCos.A'); f.l('Flat.Result', 'YawCos.B')
f.n('RigVMFunction_MathDoubleAtan2', 'Yaw', x + 2100, 0); f.l('YawSin.Result', 'Yaw.A'); f.l('YawCos.Result', 'Yaw.B')
f.n('RigVMFunction_MathDoubleRad', 'YawLim', x + 2100, 300); f.l(E + '.YawLimitDeg', 'YawLim.Value')
f.n('RigVMFunction_MathDoubleNegate', 'YawLimNeg', x + 2400, 300); f.l('YawLim.Result', 'YawLimNeg.Value')
f.n('RigVMFunction_MathDoubleClamp', 'YawClamped', x + 2700, 0); f.l('Yaw.Result', 'YawClamped.Value'); f.l('YawLimNeg.Result', 'YawClamped.Minimum'); f.l('YawLim.Result', 'YawClamped.Maximum')
f.n('RigVMFunction_MathQuaternionFromAxisAndAngle', 'YawTurn', x + 3000, 0); f.l(E + '.Up', 'YawTurn.Axis'); f.l('YawClamped.Result', 'YawTurn.Angle')
f.n('RigVMFunction_MathQuaternionMul', 'YawRot', x + 3300, 0); f.l('YawTurn.Result', 'YawRot.A'); f.l('GetYaw.Transform.Rotation', 'YawRot.B')
f.n('RigUnit_SetRotation', 'SetYaw', x + 3600, 0); f.l(E + '.YawBone', 'SetYaw.Item'); f.v('SetYaw.Space', GLOBAL); f.l('YawRot.Result', 'SetYaw.Value'); f.v('SetYaw.bPropagateToChildren', 'True')
# the leg's plane after the yaw: Out (horizontal, outward) and Up
f.n('RigVMFunction_MathQuaternionRotateVector', 'Out', x + 3300, 400); f.l('YawTurn.Result', 'Out.Transform'); f.l('RestOutNow.Result', 'Out.Vector')
f.n('RigVMFunction_MathVectorDot', 'TargetOut', x + 3600, 400); f.l('ToTarget.Result', 'TargetOut.A'); f.l('Out.Result', 'TargetOut.B')
# two-bone solve in the plane, knee up, no stretch; out of reach: pulled back in
f.n('RigVMFunction_MathDoubleAtan2', 'TargetAngle', x + 3900, 400); f.l('TargetUp.Result', 'TargetAngle.A'); f.l('TargetOut.Result', 'TargetAngle.B')
f.n('RigVMFunction_MathVectorMake', 'PlaneVec', x + 3900, 700); f.l('TargetOut.Result', 'PlaneVec.X'); f.l('TargetUp.Result', 'PlaneVec.Y')
f.n('RigVMFunction_MathVectorLength', 'Reach', x + 4200, 700); f.l('PlaneVec.Result', 'Reach.Value')
f.n('RigVMFunction_MathDoubleClamp', 'ReachClamped', x + 4500, 700); f.l('Reach.Result', 'ReachClamped.Value'); f.l(E + '.ReachMin', 'ReachClamped.Minimum'); f.l(E + '.ReachMax', 'ReachClamped.Maximum')
f.n('RigVMFunction_MathDoubleLawOfCosine', 'Triangle', x + 4800, 700); f.l(E + '.UpperLength', 'Triangle.A'); f.l(E + '.LowerLength', 'Triangle.B'); f.l('ReachClamped.Result', 'Triangle.C')
f.n('RigVMFunction_MathDoubleAdd', 'UpperAngle', x + 5100, 400); f.l('TargetAngle.Result', 'UpperAngle.A'); f.l('Triangle.BetaAngle', 'UpperAngle.B')
f.n('RigVMFunction_MathDoubleSub', 'UpperFromRest', x + 5400, 400); f.l('UpperAngle.Result', 'UpperFromRest.A'); f.l(E + '.UpperRestAngle', 'UpperFromRest.B')
f.n('RigVMFunction_MathDoubleRad', 'UpLim', x + 5400, 700); f.l(E + '.UpperUpDeg', 'UpLim.Value')
f.n('RigVMFunction_MathDoubleRad', 'DownLim', x + 5400, 900); f.l(E + '.UpperDownDeg', 'DownLim.Value')
f.n('RigVMFunction_MathDoubleNegate', 'DownLimNeg', x + 5700, 900); f.l('DownLim.Result', 'DownLimNeg.Value')
f.n('RigVMFunction_MathDoubleClamp', 'UpperClamped', x + 6000, 400); f.l('UpperFromRest.Result', 'UpperClamped.Value'); f.l('DownLimNeg.Result', 'UpperClamped.Minimum'); f.l('UpLim.Result', 'UpperClamped.Maximum')
f.n('RigVMFunction_MathDoubleAdd', 'UpperFinal', x + 6300, 400); f.l(E + '.UpperRestAngle', 'UpperFinal.A'); f.l('UpperClamped.Result', 'UpperFinal.B')
f.n('RigVMFunction_MathDoubleCos', 'UpperCos', x + 6600, 400); f.l('UpperFinal.Result', 'UpperCos.Value')
f.n('RigVMFunction_MathDoubleSin', 'UpperSin', x + 6600, 600); f.l('UpperFinal.Result', 'UpperSin.Value')
f.n('RigVMFunction_MathVectorScale', 'UpperDirOut', x + 6900, 400); f.l('Out.Result', 'UpperDirOut.Value'); f.l('UpperCos.Result', 'UpperDirOut.Factor')
f.n('RigVMFunction_MathVectorScale', 'UpperDirUp', x + 6900, 600); f.l(E + '.Up', 'UpperDirUp.Value'); f.l('UpperSin.Result', 'UpperDirUp.Factor')
f.n('RigVMFunction_MathVectorAdd', 'UpperDir', x + 7200, 400); f.l('UpperDirOut.Result', 'UpperDir.A'); f.l('UpperDirUp.Result', 'UpperDir.B')
f.n('RigVMFunction_MathDoubleMul', 'KneeOut', x + 6900, 900); f.l(E + '.UpperLength', 'KneeOut.A'); f.l('UpperCos.Result', 'KneeOut.B')
f.n('RigVMFunction_MathDoubleMul', 'KneeUp', x + 6900, 1100); f.l(E + '.UpperLength', 'KneeUp.A'); f.l('UpperSin.Result', 'KneeUp.B')
f.n('RigVMFunction_MathDoubleSub', 'BladeOut', x + 7200, 900); f.l('TargetOut.Result', 'BladeOut.A'); f.l('KneeOut.Result', 'BladeOut.B')
f.n('RigVMFunction_MathDoubleSub', 'BladeUp', x + 7200, 1100); f.l('TargetUp.Result', 'BladeUp.A'); f.l('KneeUp.Result', 'BladeUp.B')
f.n('RigVMFunction_MathDoubleAtan2', 'BladeAngle', x + 7500, 1000); f.l('BladeUp.Result', 'BladeAngle.A'); f.l('BladeOut.Result', 'BladeAngle.B')
f.n('RigVMFunction_MathDoubleSub', 'BladeRel', x + 7800, 1000); f.l('BladeAngle.Result', 'BladeRel.A'); f.l('UpperFinal.Result', 'BladeRel.B')
f.n('RigVMFunction_MathDoubleSub', 'BladeFromRest', x + 8100, 1000); f.l('BladeRel.Result', 'BladeFromRest.A'); f.l(E + '.BladeRestAngle', 'BladeFromRest.B')
f.n('RigVMFunction_MathDoubleRad', 'OutLim', x + 8100, 1300); f.l(E + '.BladeOutDeg', 'OutLim.Value')
f.n('RigVMFunction_MathDoubleRad', 'InLim', x + 8100, 1500); f.l(E + '.BladeInDeg', 'InLim.Value')
f.n('RigVMFunction_MathDoubleNegate', 'InLimNeg', x + 8400, 1500); f.l('InLim.Result', 'InLimNeg.Value')
f.n('RigVMFunction_MathDoubleClamp', 'BladeClamped', x + 8700, 1000); f.l('BladeFromRest.Result', 'BladeClamped.Value'); f.l('InLimNeg.Result', 'BladeClamped.Minimum'); f.l('OutLim.Result', 'BladeClamped.Maximum')
f.n('RigVMFunction_MathDoubleAdd', 'BladeBase', x + 9000, 1000); f.l('UpperFinal.Result', 'BladeBase.A'); f.l(E + '.BladeRestAngle', 'BladeBase.B')
f.n('RigVMFunction_MathDoubleAdd', 'BladeFinal', x + 9300, 1000); f.l('BladeBase.Result', 'BladeFinal.A'); f.l('BladeClamped.Result', 'BladeFinal.B')
f.n('RigVMFunction_MathDoubleCos', 'BladeCos', x + 9600, 1000); f.l('BladeFinal.Result', 'BladeCos.Value')
f.n('RigVMFunction_MathDoubleSin', 'BladeSin', x + 9600, 1200); f.l('BladeFinal.Result', 'BladeSin.Value')
f.n('RigVMFunction_MathVectorScale', 'BladeDirOut', x + 9900, 1000); f.l('Out.Result', 'BladeDirOut.Value'); f.l('BladeCos.Result', 'BladeDirOut.Factor')
f.n('RigVMFunction_MathVectorScale', 'BladeDirUp', x + 9900, 1200); f.l(E + '.Up', 'BladeDirUp.Value'); f.l('BladeSin.Result', 'BladeDirUp.Factor')
f.n('RigVMFunction_MathVectorAdd', 'BladeDir', x + 10200, 1000); f.l('BladeDirOut.Result', 'BladeDir.A'); f.l('BladeDirUp.Result', 'BladeDir.B')
# turn the upper leg, then the blade, from where they point now to the solved directions (both lie in the leg's plane,
# so each turn is a turn about the leg's hinge)
f.n('RigUnit_GetTransform', 'GetUpper', x + 7200, -400); f.l(E + '.UpperBone', 'GetUpper.Item'); f.v('GetUpper.Space', GLOBAL)
f.n('RigUnit_GetTransform', 'GetLower', x + 7200, -700); f.l(E + '.LowerBone', 'GetLower.Item'); f.v('GetLower.Space', GLOBAL)
f.n('RigVMFunction_MathVectorSub', 'UpperNow', x + 7500, -400); f.l('GetLower.Transform.Translation', 'UpperNow.A'); f.l('GetUpper.Transform.Translation', 'UpperNow.B')
f.n('RigVMFunction_MathQuaternionFromTwoVectors', 'UpperTurn', x + 7800, -400); f.l('UpperNow.Result', 'UpperTurn.A'); f.l('UpperDir.Result', 'UpperTurn.B')
f.n('RigVMFunction_MathQuaternionMul', 'UpperRot', x + 8100, -400); f.l('UpperTurn.Result', 'UpperRot.A'); f.l('GetUpper.Transform.Rotation', 'UpperRot.B')
f.n('RigUnit_SetRotation', 'SetUpper', x + 8400, -400); f.l(E + '.UpperBone', 'SetUpper.Item'); f.v('SetUpper.Space', GLOBAL); f.l('UpperRot.Result', 'SetUpper.Value'); f.v('SetUpper.bPropagateToChildren', 'True')
f.n('RigUnit_GetTransform', 'GetLowerNow', x + 10200, -400); f.l(E + '.LowerBone', 'GetLowerNow.Item'); f.v('GetLowerNow.Space', GLOBAL)
f.n('RigUnit_GetTransform', 'GetTipNow', x + 10200, -700); f.l(E + '.TipBone', 'GetTipNow.Item'); f.v('GetTipNow.Space', GLOBAL)
f.n('RigVMFunction_MathVectorSub', 'BladeNow', x + 10500, -400); f.l('GetTipNow.Transform.Translation', 'BladeNow.A'); f.l('GetLowerNow.Transform.Translation', 'BladeNow.B')
f.n('RigVMFunction_MathQuaternionFromTwoVectors', 'BladeTurn', x + 10800, -400); f.l('BladeNow.Result', 'BladeTurn.A'); f.l('BladeDir.Result', 'BladeTurn.B')
f.n('RigVMFunction_MathQuaternionMul', 'BladeRot', x + 11100, -400); f.l('BladeTurn.Result', 'BladeRot.A'); f.l('GetLowerNow.Transform.Rotation', 'BladeRot.B')
f.n('RigUnit_SetRotation', 'SetBlade', x + 11400, -400); f.l(E + '.LowerBone', 'SetBlade.Item'); f.v('SetBlade.Space', GLOBAL); f.l('BladeRot.Result', 'SetBlade.Value'); f.v('SetBlade.bPropagateToChildren', 'True')
# execution order
f.l(E + '.ExecuteContext', 'SetYaw.ExecutePin'); f.l('SetYaw.ExecutePin', 'SetUpper.ExecutePin'); f.l('SetUpper.ExecutePin', 'SetBlade.ExecutePin'); f.l('SetBlade.ExecutePin', 'Return.ExecuteContext')

# ---------------------------------------------------------------- main graph (Forward Solve)
# ABP_Leaper sets the inputs as bones before this rig runs: the hull on `body` (height, pitch, roll), the four foot
# targets on `ik_foot_*` (Astra's IK target bones), and later the turret and gun. The rig reads them and solves the legs.
mc = bp.get_controller_by_name('RigVMModel')
g = mc.get_graph()
for nd in list(g.get_nodes()):
    mc.remove_node_by_name(nd.get_name())
m = G(mc)
m.n('RigUnit_BeginExecution', 'Begin', -400, 0)
m.n('RigUnit_GetTransform', 'HullNow', 0, 300); m.v('HullNow.Item', key('body')); m.v('HullNow.Space', GLOBAL)
m.n('RigVMFunction_MathQuaternionRotateVector', 'HullUp', 300, 300); m.l('HullNow.Transform.Rotation', 'HullUp.Transform'); m.v('HullUp.Vector', vec(0, 0, 1))
prev = 'Begin.ExecuteContext'
for i, l in enumerate(LEGS):
    nm = 'SolveLeg_' + l.upper()
    r = mc.add_function_reference_node(fn, unreal.Vector2D(1000 + i * 500, 0), nm)
    if r is None:
        out['errors'].append('ref ' + nm); continue
    gg = geo[l]
    m.v(nm + '.YawBone', key('leg_%s_yaw' % l)); m.v(nm + '.UpperBone', key('leg_%s_upper' % l))
    m.v(nm + '.LowerBone', key('leg_%s_lower' % l)); m.v(nm + '.TipBone', key('leg_%s_tip' % l))
    m.v(nm + '.RestOut', vec(*gg['d0'])); m.v(nm + '.UpperLength', '%.6f' % gg['L1']); m.v(nm + '.LowerLength', '%.6f' % gg['L2'])
    m.v(nm + '.UpperRestAngle', '%.8f' % gg['a1']); m.v(nm + '.BladeRestAngle', '%.8f' % gg['rel'])
    m.v(nm + '.ReachMin', '%.4f' % gg['dmin']); m.v(nm + '.ReachMax', '%.4f' % gg['dmax'])
    m.l('HullNow.Transform.Rotation', nm + '.BodyQuat'); m.l('HullUp.Result', nm + '.Up')
    tg = 'Foot_' + l.upper()
    m.n('RigUnit_GetTransform', tg, 700 + i * 500, 300); m.v(tg + '.Item', key('ik_foot_' + l)); m.v(tg + '.Space', GLOBAL)
    m.l(tg + '.Transform.Translation', nm + '.Target')
    for k, (pin, var) in enumerate([('YawLimitDeg', 'LegYawLimitDeg'), ('UpperUpDeg', 'UpperUpLimitDeg'), ('UpperDownDeg', 'UpperDownLimitDeg'), ('BladeOutDeg', 'BladeOutLimitDeg'), ('BladeInDeg', 'BladeInLimitDeg')]):
        m.get(var, nm + '.' + pin, 800 + i * 500, 500 + k * 100)
    m.l(prev, nm + '.ExecuteContext'); prev = nm + '.ExecuteContext'
try:
    bp.set_auto_vm_recompile(True)
    bp.recompile_vm()
except Exception as e:
    out['errors'].append('recompile ' + str(e)[:100])
out['main_nodes'] = len(g.get_nodes())
out['fn_nodes'] = len(fn.get_contained_graph().get_nodes())
RESULT = out



