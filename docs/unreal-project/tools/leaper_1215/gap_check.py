# Leaper, Part 2: the blade-to-leg gap, in Unreal, on SK_Leaper's LOD0 (Geometry Script).
# Each vertex goes with the bone that carries most of its weight. For one leg, the pieces the lower bone carries
# (the blade and what turns with it) are turned about the knee's hinge (the lower bone's own X) by a blade angle,
# and the smallest distance to the pieces the upper bone carries is measured, both ways (vertex to surface).
# Blade angles are Rig.json's: + out (opening), - in (folding); Unreal turns the bone the opposite way round its X.
import unreal, math, json
GS = unreal
LEG = globals().get('LEG', 'fl')
ANGLES = globals().get('ANGLES', [0.0, -10.0, 50.0])
skm = unreal.load_asset('/Game/Shamble/Vehicles/Soviets/Leaper/SK_Leaper')
dm = unreal.DynamicMesh()
dm, outcome = GS.GeometryScript_AssetUtils.copy_mesh_from_skeletal_mesh(skm, dm, GS.GeometryScriptCopyMeshFromAssetOptions(), GS.GeometryScriptMeshReadLOD())
info = {'outcome': str(outcome)}
_, bones = GS.GeometryScript_BoneWeights.get_all_bones_info(dm)
names = {b.index: str(b.name) for b in bones}
_, vl, _ = GS.GeometryScript_MeshQueries.get_all_vertex_positions(dm, False)
P = [(v.x, v.y, v.z) for v in GS.GeometryScript_List.convert_vector_list_to_array(vl)]
_, tl, _ = GS.GeometryScript_MeshQueries.get_all_triangle_indices(dm, False)
T = [(t.x, t.y, t.z) for t in GS.GeometryScript_List.convert_triangle_list_to_array(tl)]
info['vertices'] = len(P); info['triangles'] = len(T)
bone_of = []
for vid in range(len(P)):
    _, bw, _ = GS.GeometryScript_BoneWeights.get_largest_vertex_bone_weight(dm, vid)
    bone_of.append(names.get(bw.bone_index, '?'))
def group(bone):
    return [t for t in T if bone_of[t[0]] == bone and bone_of[t[1]] == bone and bone_of[t[2]] == bone]
upper = group('leg_%s_upper' % LEG); lower = group('leg_%s_lower' % LEG)
info['tris_upper'] = len(upper); info['tris_lower'] = len(lower)
info['mixed_tris_on_leg'] = sum(1 for t in T if len({bone_of[t[0]], bone_of[t[1]], bone_of[t[2]]}) > 1 and any(('leg_%s_' % LEG) in bone_of[i] for i in t))
# islands of the lower bone's triangles (pieces that share no vertex)
parent = {}
def find(a):
    while parent[a] != a:
        parent[a] = parent[parent[a]]; a = parent[a]
    return a
for t in lower:
    for v in t: parent.setdefault(v, v)
    ra, rb, rc = find(t[0]), find(t[1]), find(t[2]); parent[rb] = ra; parent[rc] = ra
isl = {}
for t in lower:
    isl.setdefault(find(t[0]), []).append(t)
# the hinge: the lower bone's position and its X axis in the mesh, from the reference pose
skel = skm.get_editor_property('skeleton')
ref = unreal.AnimPoseExtensions.get_reference_pose(skel)
kt = unreal.AnimPoseExtensions.get_bone_pose(ref, 'leg_%s_lower' % LEG, unreal.AnimPoseSpaces.WORLD)
knee = (kt.translation.x, kt.translation.y, kt.translation.z)
q = kt.rotation
def qrot(q, v):
    x, y, z, w = q.x, q.y, q.z, q.w
    tx, ty, tz = 2 * (y * v[2] - z * v[1]), 2 * (z * v[0] - x * v[2]), 2 * (x * v[1] - y * v[0])
    return (v[0] + w * tx + (y * tz - z * ty), v[1] + w * ty + (z * tx - x * tz), v[2] + w * tz + (x * ty - y * tx))
axis = qrot(q, (1.0, 0.0, 0.0)); n = math.sqrt(sum(c * c for c in axis)); axis = tuple(c / n for c in axis)
info['knee'] = [round(c, 2) for c in knee]; info['hinge_axis'] = [round(c, 4) for c in axis]
def rot(p, ang):
    c, s = math.cos(ang), math.sin(ang)
    v = (p[0] - knee[0], p[1] - knee[1], p[2] - knee[2])
    d = sum(a * b for a, b in zip(axis, v))
    cr = (axis[1] * v[2] - axis[2] * v[1], axis[2] * v[0] - axis[0] * v[2], axis[0] * v[1] - axis[1] * v[0])
    r = tuple(v[i] * c + cr[i] * s + axis[i] * d * (1 - c) for i in range(3))
    return (r[0] + knee[0], r[1] + knee[1], r[2] + knee[2])
def build(tris, ang=None):
    vids = sorted({v for t in tris for v in t}); idx = {v: i for i, v in enumerate(vids)}
    pts = [P[v] if ang is None else rot(P[v], ang) for v in vids]
    m = unreal.DynamicMesh()
    m, _ = GS.GeometryScript_MeshEdits.add_vertices_to_mesh(m, GS.GeometryScript_List.convert_array_to_vector_list([unreal.Vector(*p) for p in pts]))
    m, _ = GS.GeometryScript_MeshEdits.add_triangles_to_mesh(m, GS.GeometryScript_List.convert_array_to_triangle_list([unreal.IntVector(idx[a], idx[b], idx[c]) for a, b, c in tris]))
    return m
def dist(a, b):
    o = GS.GeometryScriptMeasureMeshDistanceOptions(); o.set_editor_property('symmetric', True)
    _, mx, mn, av, rms = GS.GeometryScript_MeshComparison.measure_distances_between_meshes(a, b, o)
    return (mx, mn, av, rms)
U = build(upper)
pieces = []
for k, tris in sorted(isl.items(), key=lambda kv: -len(kv[1])):
    vs = {v for t in tris for v in t}
    c = tuple(sum(P[v][i] for v in vs) / len(vs) for i in range(3))
    far = max(math.dist(P[v], knee) for v in vs)
    pieces.append({'tris': len(tris), 'centre_from_knee_cm': round(math.dist(c, knee), 1), 'reach_from_knee_cm': round(far, 1), 'key': k})
info['lower_pieces'] = [{kk: vv for kk, vv in p.items() if kk != 'key'} for p in pieces]
# finer: every triangle cut into (level + 1)^2 so the vertex-to-surface distance approaches the surface-to-surface gap
LEVEL = globals().get('LEVEL', 0)
def fine(m):
    return GS.GeometryScript_MeshSubdivide.apply_uniform_tessellation(m, LEVEL) if LEVEL > 0 else m
U = fine(U)
ONLY = globals().get('ONLY', None)
if ONLY is not None:
    pieces = [pieces[i] for i in ONLY]
    info['measured_pieces'] = [{kk: vv for kk, vv in p.items() if kk != 'key'} for p in pieces]
res = {}
for a in ANGLES:
    ang_ue = math.radians(-a)          # Rig.json's blade angle -> Unreal's turn about the bone's +X
    row = []
    for p in pieces:
        d = dist(U, fine(build(isl[p['key']], ang_ue)))
        row.append([round(x, 3) if isinstance(x, float) else str(x) for x in (d if isinstance(d, tuple) else (d,))])
    res[str(a)] = row
info['distances_by_angle (per lower piece: max, min, mean, rms)'] = res
RESULT = info
