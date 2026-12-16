# Map 01 blockout: the walking routes from start C and the narrowest gap on each, worked out from Map01_Layout.json.
# Plain Python (no numpy). Writes routes.json next to this file; play_walks.py walks the soldier along these routes in Play.
#
# Blocked for walking: the water (outside the coast, inside the lakes), the raised centre and the hills (3.5 m sides),
# the cover, the structures and the ramps' sides. A route that ends at a ramp's foot leaves that ramp out.
# Path: A* on a 1 m grid (obstacles grown by one cell), then pulled tight against the exact shapes with CLEAR_M clearance.
# Gap: every metre along the route, the shortest line through that point from one blocked edge to another (2 degree steps).
import json, math, heapq, os

HERE = os.path.dirname(os.path.abspath(__file__)) if '__file__' in globals() else '.'
L = json.load(open(os.path.join(HERE, '..', '..', 'Claude outputs', 'Map01', 'Map01_Layout.json'), encoding='utf-8'))
CLEAR_M = 0.5          # the soldier's capsule is 0.35 m in radius
CELL = 1.0
X0, Y0, N = -195.0, -195.0, 395

def rect(c, yaw, ln, wd):
    a = math.radians(yaw); ux, uy = math.cos(a), math.sin(a); vx, vy = -uy, ux
    return [(c[0] + i * ln / 2 * ux + j * wd / 2 * vx, c[1] + i * ln / 2 * uy + j * wd / 2 * vy) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
def ramp_poly(r):
    ux, uy = -r['down_dir'][0], -r['down_dir'][1]
    c = (r['foot_mid'][0] + ux * r['length'] / 2, r['foot_mid'][1] + uy * r['length'] / 2)
    return rect(c, math.degrees(math.atan2(uy, ux)), r['length'], r['width'])

SOLIDS = {'centre': L['plateau']}
for h in L['hills']: SOLIDS[h['id']] = h['poly']
for i, c in enumerate(L['cover']): SOLIDS['cover_%d_%s' % (i, c['kind'])] = c['poly']
for s in L['structures']: SOLIDS[s['id']] = rect(s['center'], s['yaw'], s['length'], s['width'])
for r in L['ramps']: SOLIDS[r['id']] = ramp_poly(r)
for i, lk in enumerate(L['lakes']): SOLIDS['lake_%d' % i] = lk

def edges_of(names):
    E = []
    for n in names:
        p = SOLIDS[n]
        for i in range(len(p)):
            E.append((p[i], p[(i + 1) % len(p)], n))
    c = L['coast']
    for i in range(len(c)):
        E.append((c[i], c[(i + 1) % len(c)], 'coast'))
    return E

def inside(pt, poly):
    x, y = pt; n = len(poly); r = False
    for i in range(n):
        x1, y1 = poly[i]; x2, y2 = poly[(i + 1) % n]
        if (y1 > y) != (y2 > y) and x < x1 + (y - y1) * (x2 - x1) / (y2 - y1):
            r = not r
    return r
def pseg(p, a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]; L2 = dx * dx + dy * dy
    t = 0.0 if L2 == 0 else max(0.0, min(1.0, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2))
    return math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy)
def cross(o, a, b):
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
def seg_inter(a, b, c, d):
    d1, d2, d3, d4 = cross(c, d, a), cross(c, d, b), cross(a, b, c), cross(a, b, d)
    return (d1 > 0) != (d2 > 0) and (d3 > 0) != (d4 > 0)
def segseg(a, b, c, d):
    if seg_inter(a, b, c, d): return 0.0
    return min(pseg(a, c, d), pseg(b, c, d), pseg(c, a, b), pseg(d, a, b))

def grid(names):
    blocked = [[False] * N for _ in range(N)]
    polys = [SOLIDS[n] for n in names]
    for i in range(N):
        x = X0 + (i + 0.5) * CELL
        def spans(poly):
            ys = []
            for k in range(len(poly)):
                (x1, y1), (x2, y2) = poly[k], poly[(k + 1) % len(poly)]
                if (x1 > x) != (x2 > x):
                    ys.append(y1 + (x - x1) * (y2 - y1) / (x2 - x1))
            ys.sort(); return [(ys[k], ys[k + 1]) for k in range(0, len(ys) - 1, 2)]
        land = spans(L['coast'])
        row = blocked[i]
        for j in range(N):
            y = Y0 + (j + 0.5) * CELL
            row[j] = not any(a <= y <= b for a, b in land)
        for poly in polys:
            for a, b in spans(poly):
                for j in range(max(0, int((a - Y0) / CELL)), min(N, int((b - Y0) / CELL) + 1)):
                    row[j] = True
    grown = [r[:] for r in blocked]
    for i in range(N):
        for j in range(N):
            if blocked[i][j]:
                for di in (-1, 0, 1):
                    for dj in (-1, 0, 1):
                        if 0 <= i + di < N and 0 <= j + dj < N:
                            grown[i + di][j + dj] = True
    return grown

def cell(p):
    return int((p[0] - X0) / CELL), int((p[1] - Y0) / CELL)
def astar(G, a, b):
    sa, sb = cell(a), cell(b)
    for s in (sa, sb):                       # start and goal cells are open even if grown over
        G[s[0]][s[1]] = False
    openq = [(0.0, 0.0, sa)]; came = {sa: None}; cost = {sa: 0.0}
    while openq:
        _, g, cur = heapq.heappop(openq)
        if cur == sb: break
        if g > cost[cur]: continue
        for di in (-1, 0, 1):
            for dj in (-1, 0, 1):
                if di == dj == 0: continue
                ni, nj = cur[0] + di, cur[1] + dj
                if not (0 <= ni < N and 0 <= nj < N) or G[ni][nj]: continue
                if di and dj and (G[cur[0] + di][cur[1]] or G[cur[0]][cur[1] + dj]): continue
                ng = g + (1.4142 if di and dj else 1.0)
                if ng < cost.get((ni, nj), 1e18):
                    cost[(ni, nj)] = ng; came[(ni, nj)] = cur
                    dx, dy = abs(ni - sb[0]), abs(nj - sb[1])
                    heapq.heappush(openq, (ng + max(dx, dy) + 0.4142 * min(dx, dy), ng, (ni, nj)))
    path = []; c = sb
    while c is not None:
        path.append((X0 + (c[0] + 0.5) * CELL, Y0 + (c[1] + 0.5) * CELL)); c = came.get(c)
    path.reverse()
    return [a] + path[1:-1] + [b]

def clear(a, b, E):
    lo_x, hi_x = min(a[0], b[0]) - CLEAR_M, max(a[0], b[0]) + CLEAR_M
    lo_y, hi_y = min(a[1], b[1]) - CLEAR_M, max(a[1], b[1]) + CLEAR_M
    for c, d, _ in E:
        if max(c[0], d[0]) < lo_x or min(c[0], d[0]) > hi_x or max(c[1], d[1]) < lo_y or min(c[1], d[1]) > hi_y:
            continue
        if segseg(a, b, c, d) < CLEAR_M:
            return False
    return True
def pull(path, E):
    out = [path[0]]; i = 0
    while i < len(path) - 1:
        j = i + 1
        while j + 1 < len(path) and clear(path[i], path[j + 1], E):
            j += 1
        out.append(path[j]); i = j
    # tighten: move each corner towards the straight line while the two legs stay clear
    for _ in range(3):
        for k in range(1, len(out) - 1):
            a, p, b = out[k - 1], out[k], out[k + 1]
            for t in (0.5, 0.25, 0.125, 0.0625):
                q = (p[0] + (a[0] + b[0] - 2 * p[0]) * t / 2, p[1] + (a[1] + b[1] - 2 * p[1]) * t / 2)
                if clear(a, q, E) and clear(q, b, E):
                    out[k] = q; break
        k = 1
        while k < len(out) - 1:
            if clear(out[k - 1], out[k + 1], E):
                out.pop(k)
            else:
                k += 1
    return out
def length(p):
    return sum(math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]) for i in range(len(p) - 1))

def ray(p, ang, E, far=60.0):
    q = (p[0] + far * math.cos(ang), p[1] + far * math.sin(ang)); best = far
    for c, d, _ in E:
        den = (q[0] - p[0]) * (d[1] - c[1]) - (q[1] - p[1]) * (d[0] - c[0])
        if abs(den) < 1e-12: continue
        t = ((c[0] - p[0]) * (d[1] - c[1]) - (c[1] - p[1]) * (d[0] - c[0])) / den
        u = ((c[0] - p[0]) * (q[1] - p[1]) - (c[1] - p[1]) * (q[0] - p[0])) / den
        if 0 < t <= 1 and 0 <= u <= 1:
            best = min(best, t * far)
    return best
def narrowest(path, E, skip_end_m=0.0):
    total = length(path); best = (1e9, None, None); s = 0.0
    seg = 0; segpos = 0.0
    pts = []
    d = 0.0
    while d <= total - skip_end_m:
        # point at distance d along the path
        acc = 0.0
        for i in range(len(path) - 1):
            l = math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1])
            if acc + l >= d:
                t = (d - acc) / l if l else 0
                pts.append((d, (path[i][0] + t * (path[i + 1][0] - path[i][0]), path[i][1] + t * (path[i + 1][1] - path[i][1]))))
                break
            acc += l
        d += 1.0
    for d, p in pts:
        near = min(pseg(p, c, e) for c, e, _ in E)
        if near > 12.0: continue
        for k in range(90):
            a = math.radians(k * 2.0)
            w = ray(p, a, E) + ray(p, a + math.pi, E)
            if w < best[0]:
                best = (w, d, p, k * 2.0)
    return best

def plateau_ok(a, b):
    return all(inside((a[0] + (b[0] - a[0]) * t / 20, a[1] + (b[1] - a[1]) * t / 20), L['plateau']) for t in range(21))

if __name__ == '__main__' or True:
    rp = {r['id']: r for r in L['ramps']}
    sp = {s['id']: s for s in L['harvester_spots']}
    st = {s['id']: s for s in L['team_starts']}
    C = tuple(st['Start_C']['center'])
    allsolid = list(SOLIDS.keys())
    def ground_route(a, b, leave_out=()):
        names = [n for n in allsolid if n not in leave_out]
        E = edges_of(names)
        G = grid(names)
        raw = astar(G, a, b)
        return pull(raw, E), E
    out = {'clearance_m': CLEAR_M, 'routes': {}}
    foot = lambda r: tuple(rp[r]['foot_mid'])
    top = lambda r: (rp[r]['foot_mid'][0] - rp[r]['down_dir'][0] * rp[r]['length'], rp[r]['foot_mid'][1] - rp[r]['down_dir'][1] * rp[r]['length'])
    jobs = [('ramp_foot_C', C, foot('Ramp_Centre_C'), ('Ramp_Centre_C',)),
            ('spot_C_first', C, tuple(sp['Spot_C_First']['center']), ()),
            ('spot_C_second', C, tuple(sp['Spot_C_Second']['center']), ()),
            ('start_A_ground', C, tuple(st['Start_A']['center']), ())]
    for name, a, b, leave in jobs:
        path, E = ground_route(a, b, leave)
        gap = narrowest(path, E)
        out['routes'][name] = {'waypoints_m': [[round(p[0], 2), round(p[1], 2)] for p in path], 'length_m': round(length(path), 2),
                               'time_at_6_3_s': round(length(path) / 6.3, 2),
                               'narrowest_gap_m': round(gap[0], 2), 'gap_at_m': gap[1], 'gap_point': [round(gap[2][0], 2), round(gap[2][1], 2)] if gap[2] else None, 'gap_angle_deg': gap[3] if len(gap) > 3 else None}
    # over the centre: C -> foot of Ramp_Centre_C -> up -> across -> down Ramp_Centre_A -> start A
    p1, E1 = ground_route(C, foot('Ramp_Centre_C'), ('Ramp_Centre_C',))
    p3, E3 = ground_route(foot('Ramp_Centre_A'), tuple(st['Start_A']['center']), ('Ramp_Centre_A',))
    across = plateau_ok(top('Ramp_Centre_C'), top('Ramp_Centre_A'))
    over = p1 + [top('Ramp_Centre_C'), top('Ramp_Centre_A')] + p3
    g1, g3 = narrowest(p1, E1), narrowest(p3, E3)
    out['routes']['start_A_over_centre'] = {'waypoints_m': [[round(p[0], 2), round(p[1], 2)] for p in over], 'length_m': round(length(over), 2),
                                            'time_at_6_3_s': round(length(over) / 6.3, 2), 'straight_across_plateau': across,
                                            'narrowest_gap_m': round(min(g1[0], g3[0]), 2), 'gap_point': [round(v, 2) for v in (g1[2] if g1[0] <= g3[0] else g3[2])]}
    json.dump(out, open(os.path.join(HERE, 'routes.json'), 'w'), indent=1)
    for k, v in out['routes'].items():
        print(k, v['length_m'], 'm', v['time_at_6_3_s'], 's  gap', v['narrowest_gap_m'], 'm at', v.get('gap_point'), ' waypoints', len(v['waypoints_m']))
