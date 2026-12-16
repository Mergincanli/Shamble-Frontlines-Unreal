# Leaper, Part 2: the leg solve as plain math, checked against Rig.json's nine samples (Blender's coordinates).
# The same steps are built into CR_Leaper: body offset -> each leg's yaw about the hull's up axis -> two-bone solve
# (knee up) in the leg's plane. Angles are reported as Rig.json does: around each bone's local X, from rest.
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
def rot(axis, ang, p):   # Rodrigues, right-handed
    axis = norm(axis); c, s = math.cos(ang), math.sin(ang)
    return add(add(mul(p, c), mul(cross(axis, p), s)), mul(axis, dot(axis, p) * (1 - c)))

B = v(R['body']['head_m'])
LEGS = ['fl', 'fr', 'rl', 'rr']
geo = {}
for l in LEGS:
    H = v(R['leg_%s_yaw' % l]['head_m']); K = v(R['leg_%s_lower' % l]['head_m']); T = v(R['leg_%s_tip' % l]['head_m'])
    d0 = norm([T[0] - H[0], T[1] - H[1], 0.0])
    up = [0, 0, 1]
    L1 = math.dist(H, K); L2 = math.dist(K, T)
    a1 = math.atan2(dot(sub(K, H), up), dot(sub(K, H), d0))
    a2 = math.atan2(dot(sub(T, K), up), dot(sub(T, K), d0))
    geo[l] = dict(H=H, d0=d0, L1=L1, L2=L2, a1=a1, rel=a2 - a1, T=T)

def solve(sample):
    dz = sample['body_z_delta_m'] * 100
    roll = math.radians(sample['body_x_roll_deg']); pitch = math.radians(sample['body_y_pitch_deg'])
    def body(p):   # body rotates about its head, then moves up by dz
        q = sub(p, B)
        q = rot([1, 0, 0], roll, q); q = rot([0, 1, 0], pitch, q)
        return add(add(q, B), [0, 0, dz])
    up = norm(sub(body([0, 0, 1 + B[2]]), body([0, 0, B[2]])))
    out = {}
    for l in LEGS:
        g = geo[l]
        H = body(g['H'])
        d0 = norm(sub(body(add(g['H'], g['d0'])), H))
        tgt = [g['T'][0], g['T'][1], sample['control_z_m'][l] * 100]   # feet at their rest spots, at the control height
        vv = sub(tgt, H)
        vh = sub(vv, mul(up, dot(vv, up)))
        psi = math.atan2(dot(cross(d0, vh), up), dot(d0, vh))
        d = rot(up, psi, d0)
        u, w = dot(vv, d), dot(vv, up)
        D = min(max(math.hypot(u, w), abs(g['L1'] - g['L2']) + 1e-3), g['L1'] + g['L2'] - 1e-3)
        a1 = math.atan2(w, u) + math.acos((g['L1'] ** 2 + D ** 2 - g['L2'] ** 2) / (2 * g['L1'] * D))
        k = (g['L1'] * math.cos(a1), g['L1'] * math.sin(a1))
        a2 = math.atan2(w - k[1], u - k[0])
        out[l] = (math.degrees(psi), math.degrees(a1 - g['a1']), math.degrees((a2 - a1) - g['rel']))
    return out

WANT = ['Stand', 'Crouch', 'Air', 'Landing', 'Raised', 'Pitch +', 'Pitch \u2013', 'Roll +', 'Roll \u2013']
res = {'geometry': {l: {'L1': round(geo[l]['L1'], 3), 'L2': round(geo[l]['L2'], 3), 'upper_rest_deg': round(math.degrees(geo[l]['a1']), 3)} for l in LEGS}, 'samples': {}, 'max_diff_per_leg': {l: 0.0 for l in LEGS}}
for s in rig['locomotion_samples']:
    if s['marker'] not in WANT:
        continue
    got = solve(s); ref = s['solved_leg_local_X_deg']
    row = {}
    for l in LEGS:
        r = (ref[l + '_yaw'], ref[l + '_upper'], ref[l + '_lower'])
        diff = max(abs(a - b) for a, b in zip(got[l], r))
        res['max_diff_per_leg'][l] = max(res['max_diff_per_leg'][l], diff)
        row[l] = {'got': [round(x, 3) for x in got[l]], 'rig': list(r), 'diff': round(diff, 4)}
    res['samples'][s['marker']] = row
RESULT = res
