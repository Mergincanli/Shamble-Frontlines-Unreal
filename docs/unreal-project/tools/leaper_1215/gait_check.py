# Leaper, Part 2: how far a planted foot can travel under the hull before a leg hits a limit (and would slide).
# Same leg solve as solve_check.py (Blender coordinates, cm). For each leg: the foot at its rest spot moved by an
# offset (along the hull when walking, around the hull's middle when turning), the hull at rest height or bobbing
# or pitched on a slope. Limits: yaw +-40, upper 46 up / 38 down, blade 50 out / 10 in, no stretch.
import json, math
RIG = 'D:/ChetGTP/outputs/Vehicles/The Soviets/Leaper/Rig.json'
rig = json.load(open(RIG, encoding='utf-8'))
R = rig['rest']
def v(a): return [a[0] * 100, a[1] * 100, a[2] * 100]
def sub(a, b): return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
def add(a, b): return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
def mul(a, s): return [a[0] * s, a[1] * s, a[2] * s]
def dot(a, b): return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
def cross(a, b): return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
def norm(a):
    l = math.sqrt(dot(a, a)); return [a[0] / l, a[1] / l, a[2] / l]
def rot(axis, ang, p):
    axis = norm(axis); c, s = math.cos(ang), math.sin(ang)
    return add(add(mul(p, c), mul(cross(axis, p), s)), mul(axis, dot(axis, p) * (1 - c)))

B = v(R['body']['head_m'])
LEGS = ['fl', 'fr', 'rl', 'rr']
geo = {}
for l in LEGS:
    H = v(R['leg_%s_yaw' % l]['head_m']); K = v(R['leg_%s_lower' % l]['head_m']); T = v(R['leg_%s_tip' % l]['head_m'])
    d0 = norm([T[0] - H[0], T[1] - H[1], 0.0])
    L1 = math.dist(H, K); L2 = math.dist(K, T)
    a1 = math.atan2(K[2] - H[2], dot(sub(K, H), d0))
    a2 = math.atan2(T[2] - K[2], dot(sub(T, K), d0))
    geo[l] = dict(H=H, d0=d0, L1=L1, L2=L2, a1=a1, rel=a2 - a1, T=T)
LIM = dict(yaw=40.0, up=46.0, down=38.0, out=50.0, inn=10.0)

def solve_leg(l, tgt, dz=0.0, roll=0.0, pitch=0.0):
    """Angles (deg) and how far the clamped tip ends from the target (cm)."""
    g = geo[l]
    def body(p):
        q = sub(p, B); q = rot([1, 0, 0], math.radians(roll), q); q = rot([0, 1, 0], math.radians(pitch), q)
        return add(add(q, B), [0, 0, dz])
    up = norm(sub(body([0, 0, 1 + B[2]]), body([0, 0, B[2]])))
    H = body(g['H']); d0 = norm(sub(body(add(g['H'], g['d0'])), H))
    vv = sub(tgt, H); vh = sub(vv, mul(up, dot(vv, up)))
    psi = math.atan2(dot(cross(d0, vh), up), dot(d0, vh))
    psi_c = max(-math.radians(LIM['yaw']), min(math.radians(LIM['yaw']), psi))
    d = rot(up, psi_c, d0)
    u, w = dot(vv, d), dot(vv, up)
    Dr = math.hypot(u, w)
    D = min(max(Dr, abs(g['L1'] - g['L2']) + 1.0), g['L1'] + g['L2'] - 1.0)
    a1 = math.atan2(w, u) + math.acos(max(-1, min(1, (g['L1'] ** 2 + D ** 2 - g['L2'] ** 2) / (2 * g['L1'] * D))))
    up_deg = math.degrees(a1 - g['a1'])
    up_c = max(-LIM['down'], min(LIM['up'], up_deg))
    a1c = g['a1'] + math.radians(up_c)
    k = (g['L1'] * math.cos(a1c), g['L1'] * math.sin(a1c))
    a2 = math.atan2(w - k[1], u - k[0])
    lo_deg = math.degrees((a2 - a1c) - g['rel'])
    lo_c = max(-LIM['inn'], min(LIM['out'], lo_deg))
    a2c = a1c + g['rel'] + math.radians(lo_c)
    tip_u = k[0] + g['L2'] * math.cos(a2c); tip_w = k[1] + g['L2'] * math.sin(a2c)
    side = cross(up, d)
    tip = add(H, add(mul(d, tip_u), mul(up, tip_w)))
    err = math.dist(tip, tgt)
    return dict(yaw=math.degrees(psi), upper=up_deg, lower=lo_deg, reach=Dr, err=err)

def foot(l, dx=0.0, turn=0.0, z=0.0):
    """Rest spot moved dx along the hull, then turned by `turn` degrees around the hull's middle (Blender: + = left)."""
    T = geo[l]['T']
    p = [T[0] + dx, T[1], 0.0]
    p = rot([0, 0, 1], math.radians(turn), p)
    return [p[0], p[1], z]

def clean_range(l, fn, lo, hi, step=1.0, tol=0.5):
    """Largest contiguous range around 0 where the tip stays within tol cm of its target."""
    def ok(x):
        return fn(l, x)['err'] <= tol
    a = 0.0
    while a - step >= lo and ok(a - step): a -= step
    b = 0.0
    while b + step <= hi and ok(b + step): b += step
    return a, b

res = {'limits': LIM, 'walk_flat': {}, 'walk_bob_top': {}, 'turn_flat': {}, 'slope20_walk': {}}
for l in LEGS:
    res['walk_flat'][l] = clean_range(l, lambda l, x: solve_leg(l, foot(l, dx=x)), -400, 400)
    res['walk_bob_top'][l] = clean_range(l, lambda l, x: solve_leg(l, foot(l, dx=x), dz=6.5), -400, 400)
    res['turn_flat'][l] = clean_range(l, lambda l, x: solve_leg(l, foot(l, turn=x)), -90, 90, step=0.25)
    # 20 degree slope rising ahead: ground z = x * tan20 (Blender +X forward); hull pitched nose up 15 (Blender pitch -15)
    def slope(l, x):
        p = foot(l, dx=x); p[2] = p[0] * math.tan(math.radians(20.0))
        return solve_leg(l, p, pitch=-15.0)
    res['slope20_walk'][l] = clean_range(l, slope, -400, 400)
# what limits the walk: the angles at the ends of the flat range
ends = {}
for l in LEGS:
    a, b = res['walk_flat'][l]
    ends[l] = {'back': {k: round(x, 2) for k, x in solve_leg(l, foot(l, dx=a - 1)).items()}, 'fwd': {k: round(x, 2) for k, x in solve_leg(l, foot(l, dx=b + 1)).items()}}
res['ends'] = ends
# the clean stance length if every foot's stance is centred on its rest spot (StepLead 0.5): 2 * min(|a|, b) over the legs
half = min(min(-res['walk_flat'][l][0], res['walk_flat'][l][1]) for l in LEGS)
half_bob = min(min(-res['walk_bob_top'][l][0], res['walk_bob_top'][l][1]) for l in LEGS)
half_slope = min(min(-res['slope20_walk'][l][0], res['slope20_walk'][l][1]) for l in LEGS)
half_turn = min(min(-res['turn_flat'][l][0], res['turn_flat'][l][1]) for l in LEGS)
res['centred'] = {'stance_cm_flat': 2 * half, 'stance_cm_bob': 2 * half_bob, 'stance_cm_slope20': 2 * half_slope, 'stance_deg_turn': 2 * half_turn}
# stance time = one StepTimeS (the other pair's swing): clean speed = stance / StepTimeS
res['clean_speed_cms'] = {str(t): {'flat': round(2 * min(half, half_bob) / t, 1), 'slope20': round(2 * half_slope / t, 1), 'turn_degs': round(2 * half_turn / t, 1)} for t in (0.25, 0.3, 0.35, 0.4)}
RESULT = res
