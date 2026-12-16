# Map 01 blockout: builds the whole blockout of Lvl_Map01_Blockout from Map01_Layout.json.
#
# Run it in the editor's Python tool (it uses top-level await) with Lvl_Map01_Blockout open (it refuses any other level). It deletes the actors in the
# Outliner folders under Map01, remakes every mesh in /Game/Shamble/Maps/Map01/Blockout and places everything again.
# The sun, sky, fog and post-process (folders Lighting and Look) and the World Settings are not touched. Took 4.2 s.
# It does not save: save the level and the meshes afterwards. Work you put in the Map01 folders by hand is deleted by a rebuild.
#
# Inputs: SCALE (horizontal, 1.0 = the JSON's metres) and the heights in metres. Heights don't scale with SCALE, so a
# smaller SCALE makes the ramps steeper: the result lists each ramp's slope and warns above max_ramp_slope_deg.
#
# Frame: the JSON's metres, X up the sketch, Y to its right, origin at the map centre, are Unreal's X and Y (x 100 cm).
import unreal, json, math

JSON = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/docs/Claude outputs/Map01/Map01_Layout.json'
SCALE = 1.0
HEIGHTS = {}                  # override any of the JSON's heights (metres): plateau, hills, cover, structures, water_surface
GROUND_THICKNESS_M = 2.0      # the ground slab: top at heights.ground, this thick
WALL_HEIGHT_M = 3.0           # the invisible shore walls: this high above the ground
WALL_THICKNESS_CM = 20.0      # they stand on the water side of the shore line, so no land is lost
WATER_REACH_M = 1200.0        # the water plane reaches this far from the centre (the map is about 185 m across each way)
LEVEL = '/Game/Shamble/Maps/Lvl_Map01_Blockout'
MESHES = '/Game/Shamble/Maps/Map01/Blockout'
MATERIALS = MESHES + '/Materials'
SPOT_BP = '/Game/Shamble/Core/HarvesterSpot/BP_HarvesterSpot'
ROOT = 'Map01'
# Tints like the sketch (sRGB). The grid lines are the same colour, darker.
COLOURS = {'Ground': (198, 138, 22), 'Centre': (255, 255, 0), 'Hill': (232, 187, 59), 'Ramp': (245, 245, 245),
           'Cover': (110, 110, 110), 'Structure': (60, 60, 60)}
WATER_COLOUR = (23, 77, 200)
WALL_COLOUR = (120, 170, 255)  # seen in the editor only: the walls are hidden in game
TYPE_NAMES = {'Barracks': 'Barracks', 'Refinery': 'Refinery', 'PowerPlant': 'Power plant', 'VehicleFactory': 'Vehicle factory'}

G = unreal
eal = unreal.EditorAssetLibrary
eas = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
MEL = unreal.MaterialEditingLibrary
at = unreal.AssetToolsHelpers.get_asset_tools()
OPTS = G.GeometryScriptPrimitiveOptions()
res = {'meshes': [], 'warnings': []}

world = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_editor_world()
if world.get_path_name().split('.')[0] != LEVEL:
    raise RuntimeError('Open ' + LEVEL + ' first; this script builds only there (open now: ' + world.get_path_name() + ')')

L = json.load(open(JSON, encoding='utf-8'))
H = dict(L['heights'])
H.update(HEIGHTS)
S = 100.0 * SCALE                 # metres in the layout -> cm in Unreal, horizontally
def cm(h):                        # heights: metres -> cm, not scaled
    return 100.0 * h
G0 = cm(H['ground'])

# ---------------------------------------------------------------- 2D helpers (layout metres)
def area(p):
    return 0.5 * sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))
def ccw(p):
    return list(p) if area(p) > 0 else list(reversed(p))
def inside(pt, poly):
    x, y = pt; n = len(poly); c = False
    for i in range(n):
        x1, y1 = poly[i]; x2, y2 = poly[(i + 1) % n]
        if (y1 > y) != (y2 > y) and x < x1 + (y - y1) * (x2 - x1) / (y2 - y1):
            c = not c
    return c
def seg_dist(p, a, b):
    ax, ay = a; bx, by = b; px, py = p
    dx, dy = bx - ax, by - ay
    t = 0.0 if dx == dy == 0 else max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
    return math.hypot(px - ax - t * dx, py - ay - t * dy)
def ring_dist(p, poly):
    return min(seg_dist(p, poly[i], poly[(i + 1) % len(poly)]) for i in range(len(poly)))
def centroid(p):
    return (sum(q[0] for q in p) / len(p), sum(q[1] for q in p) / len(p))

# ---------------------------------------------------------------- materials
def lin(rgb, k=1.0):
    f = lambda v: ((v / 255.0) / 12.92 if v / 255.0 <= 0.04045 else (((v / 255.0) + 0.055) / 1.055) ** 2.4) * k
    return unreal.LinearColor(f(rgb[0]), f(rgb[1]), f(rgb[2]), 1.0)
def material(name, parent, values):
    path = MATERIALS + '/' + name
    mi = unreal.load_asset(path) if eal.does_asset_exist(path) else at.create_asset(name, MATERIALS, unreal.MaterialInstanceConstant, unreal.MaterialInstanceConstantFactoryNew())
    MEL.set_material_instance_parent(mi, unreal.load_asset(parent))
    for k, v in values.items():
        MEL.set_material_instance_vector_parameter_value(mi, k, v)
    MEL.update_material_instance(mi)
    return mi
GRID = '/Game/Shamble/LevelPrototyping/Materials/M_PrototypeGrid'
FLAT = '/Game/Shamble/LevelPrototyping/Materials/M_FlatCol'
MAT = {k: material('MI_Map01_' + k, GRID, {'SurfaceColor': lin(c), 'GridColor': lin(c, 0.45), 'SubGridColor': lin(c, 0.75)}) for k, c in COLOURS.items()}
MAT['Water'] = material('MI_Map01_Water', FLAT, {'Base Color': lin(WATER_COLOUR)})
MAT['Wall'] = material('MI_Map01_ShoreWall', FLAT, {'Base Color': lin(WALL_COLOUR)})

# ---------------------------------------------------------------- meshes
def finish(dm):
    so = G.GeometryScriptSplitNormalsOptions(); so.set_editor_property('split_by_opening_angle', True); so.set_editor_property('opening_angle_deg', 15.0)
    G.GeometryScript_Normals.compute_split_normals(dm, so, G.GeometryScriptCalculateNormalsOptions())
    return dm
def save_mesh(dm, name, mat):
    path = MESHES + '/' + name
    if eal.does_asset_exist(path):
        sm = unreal.load_asset(path)
        o = G.GeometryScriptCopyMeshToAssetOptions()
        o.set_editor_property('enable_recompute_normals', False)
        o.set_editor_property('enable_recompute_tangents', True)
        o.set_editor_property('emit_transaction', False)
        G.GeometryScript_AssetUtils.copy_mesh_to_static_mesh(dm, sm, o, G.GeometryScriptMeshWriteLOD(), True)
    else:
        o = G.GeometryScriptCreateNewStaticMeshAssetOptions()
        o.set_editor_property('enable_recompute_normals', False)
        o.set_editor_property('enable_recompute_tangents', True)
        o.set_editor_property('enable_nanite', False)
        o.set_editor_property('enable_collision', True)
        o.set_editor_property('collision_mode', unreal.CollisionTraceFlag.CTF_USE_COMPLEX_AS_SIMPLE)
        sm, outcome = G.GeometryScript_NewAssetUtils.create_new_static_mesh_asset_from_mesh(dm, path, o)
    bs = sm.get_editor_property('body_setup')
    bs.set_editor_property('collision_trace_flag', unreal.CollisionTraceFlag.CTF_USE_COMPLEX_AS_SIMPLE)
    sm.set_material(0, mat)
    res['meshes'].append([name, dm.get_num_triangle_i_ds()])
    return sm
def v2(p, origin):                  # layout metres -> local cm around origin
    return G.Vector2D((p[0] - origin[0]) * S, (p[1] - origin[1]) * S)
def prism(poly, z0, height, origin):
    dm = G.DynamicMesh()
    G.GeometryScript_Primitives.append_simple_extrude_polygon(dm, OPTS, G.Transform(location=G.Vector(0, 0, z0)), [v2(p, origin) for p in ccw(poly)], height, 0, True, G.GeometryScriptPrimitiveOriginMode.BASE)
    return dm
def face(dm, pts, want):            # one flat face, turned to face `want`
    f = G.DynamicMesh()
    G.GeometryScript_Primitives.append_triangulated_polygon3d(f, OPTS, G.Transform(), pts)
    n = f.get_triangle_face_normal(0)[0]
    if n.x * want[0] + n.y * want[1] + n.z * want[2] < 0:
        f = G.DynamicMesh()
        G.GeometryScript_Primitives.append_triangulated_polygon3d(f, OPTS, G.Transform(), list(reversed(pts)))
    dm.append_mesh(f, G.Transform())

# ---------------------------------------------------------------- clear the previous build
removed = 0
for a in eas.get_all_level_actors():
    if str(a.get_folder_path()).split('/')[0] == ROOT or a.get_class().get_name() == 'BP_HarvesterSpot_C':
        eas.destroy_actor(a); removed += 1
res['removed_actors'] = removed

def place(sm, label, folder, loc, yaw=0.0, scale=(1.0, 1.0, 1.0)):
    a = eas.spawn_actor_from_object(sm, loc, G.Rotator(roll=0.0, pitch=0.0, yaw=yaw))
    a.set_actor_label(label)
    a.set_folder_path(ROOT + '/' + folder)
    a.set_actor_scale3d(G.Vector(*scale))
    c = a.static_mesh_component
    c.set_mobility(unreal.ComponentMobility.STATIC)
    c.set_collision_profile_name('BlockAll')
    return a

# ---------------------------------------------------------------- ground: the coast slab with the six lakes cut out
gnd = prism(L['coast'], G0 - cm(GROUND_THICKNESS_M), cm(GROUND_THICKNESS_M), (0, 0))
cut = G.DynamicMesh()
for lake in L['lakes']:
    cut.append_mesh(prism(lake, G0 - cm(GROUND_THICKNESS_M) - 100.0, cm(GROUND_THICKNESS_M) + 200.0, (0, 0)), G.Transform())
G.GeometryScript_MeshBooleans.apply_mesh_boolean(gnd, G.Transform(), cut, G.Transform(), G.GeometryScriptBooleanOperation.SUBTRACT, G.GeometryScriptMeshBooleanOptions())
place(save_mesh(finish(gnd), 'SM_Map01_Ground', MAT['Ground']), 'Ground', 'Ground', G.Vector(0, 0, 0))

# ---------------------------------------------------------------- water: a flat plane, and the invisible shore walls
wdm = G.DynamicMesh()
G.GeometryScript_Primitives.append_box(wdm, OPTS, G.Transform(location=G.Vector(0, 0, -20.0)), 2 * WATER_REACH_M * 100.0, 2 * WATER_REACH_M * 100.0, 20.0, 0, 0, 0, G.GeometryScriptPrimitiveOriginMode.BASE)
water = place(save_mesh(wdm, 'SM_Map01_Water', MAT['Water']), 'Water', 'Water', G.Vector(0, 0, cm(H['water_surface'])))
water.static_mesh_component.set_editor_property('cast_shadow', False)

walls = G.DynamicMesh()
T = WALL_THICKNESS_CM
nwall = 0
for ring, water_inside in [(L['coast'], False)] + [(lk, True) for lk in L['lakes']]:
    p = ccw(ring)
    for i in range(len(p)):
        a, b = p[i], p[(i + 1) % len(p)]
        ax, ay, bx, by = a[0] * S, a[1] * S, b[0] * S, b[1] * S
        dx, dy = bx - ax, by - ay
        ln = math.hypot(dx, dy)
        if ln < 1e-3:
            continue
        nx, ny = dy / ln, -dx / ln          # outward of a counter-clockwise ring
        if water_inside:
            nx, ny = -nx, -ny               # a lake's water is inside it
        cx, cy = (ax + bx) / 2 + nx * T / 2, (ay + by) / 2 + ny * T / 2
        G.GeometryScript_Primitives.append_box(walls, OPTS, G.Transform(location=G.Vector(cx, cy, G0 - 100.0), rotation=G.Rotator(roll=0.0, pitch=0.0, yaw=math.degrees(math.atan2(dy, dx)))),
                                               ln + 2 * T, T, cm(WALL_HEIGHT_M) + 100.0, 0, 0, 0, G.GeometryScriptPrimitiveOriginMode.BASE)
        nwall += 1
wa = place(save_mesh(walls, 'SM_Map01_ShoreWalls', MAT['Wall']), 'ShoreWalls', 'Water', G.Vector(0, 0, 0))
wc = wa.static_mesh_component
wc.set_collision_enabled(unreal.CollisionEnabled.QUERY_AND_PHYSICS)
wc.set_collision_object_type(unreal.CollisionChannel.ECC_WORLD_STATIC)
wc.set_collision_response_to_all_channels(unreal.CollisionResponseType.ECR_BLOCK)
wc.set_collision_response_to_channel(unreal.CollisionChannel.ECC_VISIBILITY, unreal.CollisionResponseType.ECR_IGNORE)
wc.set_collision_response_to_channel(unreal.CollisionChannel.ECC_CAMERA, unreal.CollisionResponseType.ECR_IGNORE)
wc.set_editor_property('cast_shadow', False)
wa.set_actor_hidden_in_game(True)
res['wall_segments'] = nwall

# ---------------------------------------------------------------- the raised centre and the hills
def raised(poly, h, name, label, folder, mat):
    o = centroid(poly)
    place(save_mesh(finish(prism(poly, 0.0, h, o)), name, mat), label, folder, G.Vector(o[0] * S, o[1] * S, G0))
raised(L['plateau'], cm(H['plateau']), 'SM_Map01_Centre', 'Centre', 'Centre', MAT['Centre'])
for h in L['hills']:
    raised(h['poly'], cm(H['hills']), 'SM_Map01_' + h['id'], h['id'], 'Hills', MAT['Hill'])

# ---------------------------------------------------------------- cover
count = {}
for c in L['cover']:
    count[c['kind']] = count.get(c['kind'], 0) + 1
    n = 'Cover_%s_%d' % (c['kind'], count[c['kind']])
    raised(c['poly'], cm(H['cover']), 'SM_Map01_' + n, n, 'Cover', MAT['Cover'])

# ---------------------------------------------------------------- ramps: foot at ground level at foot_mid, up along -down_dir
tops = {'Centre': (L['plateau'], H['plateau'])}
for h in L['hills']:
    tops[h['id']] = (h['poly'], H['hills'])
res['ramps'] = []
for r in L['ramps']:
    poly, top_h = tops[r['to']]
    rise = cm(top_h)                                  # rises to the top it leads to
    ln, w = r['length'] * S, r['width'] * S
    ux, uy = -r['down_dir'][0], -r['down_dir'][1]
    m = G.DynamicMesh()
    V = G.Vector
    fl, fr, tl, tr, bl, br = V(0, -w / 2, 0), V(0, w / 2, 0), V(ln, -w / 2, rise), V(ln, w / 2, rise), V(ln, -w / 2, 0), V(ln, w / 2, 0)
    face(m, [fl, fr, tr, tl], (-rise, 0, ln))         # the slope
    face(m, [fl, bl, br, fr], (0, 0, -1))             # bottom
    face(m, [bl, br, tr, tl], (1, 0, 0))              # back, against the top
    face(m, [fl, tl, bl], (0, -1, 0))                 # sides
    face(m, [fr, br, tr], (0, 1, 0))
    yaw = math.degrees(math.atan2(uy, ux))
    place(save_mesh(m, 'SM_Map01_' + r['id'], MAT['Ramp']), r['id'], 'Ramps', G.Vector(r['foot_mid'][0] * S, r['foot_mid'][1] * S, G0), yaw)
    slope = math.degrees(math.atan2(rise, ln))
    top_mid = (r['foot_mid'][0] + ux * r['length'], r['foot_mid'][1] + uy * r['length'])
    res['ramps'].append({'id': r['id'], 'slope_deg': round(slope, 2), 'length_m': round(ln / 100, 2), 'rise_m': round(rise / 100, 2),
                         'top_mid_to_outline_m': round(ring_dist(top_mid, poly), 2), 'foot_inside_outline': inside(r['foot_mid'], poly)})
    if slope > H['max_ramp_slope_deg'] + 1e-6:
        res['warnings'].append('%s is %.2f deg, steeper than %.1f' % (r['id'], slope, H['max_ramp_slope_deg']))

# ---------------------------------------------------------------- structures: boxes with a label on top
box = G.DynamicMesh()
G.GeometryScript_Primitives.append_box(box, OPTS, G.Transform(), 100.0, 100.0, 100.0, 0, 0, 0, G.GeometryScriptPrimitiveOriginMode.BASE)
box_sm = save_mesh(box, 'SM_Map01_Box', MAT['Structure'])
for s in L['structures']:
    hgt = cm(H['structures'])
    loc = G.Vector(s['center'][0] * S, s['center'][1] * S, G0)
    place(box_sm, s['id'], 'Structures', loc, s['yaw'], (s['length'] * S / 100.0, s['width'] * S / 100.0, hgt / 100.0))
    # the label lies on the roof, along the long side, turned so its top points up the sketch (+X) as far as it can
    a = math.radians(s['yaw'])
    rx, ry = math.cos(a), math.sin(a)
    if ry * 1.0 < 0 or (abs(ry) < 1e-6 and rx < 0):   # up = (ry, -rx); keep its X >= 0
        rx, ry = -rx, -ry
    t = eas.spawn_actor_from_class(unreal.TextRenderActor, G.Vector(loc.x, loc.y, G0 + hgt + 5.0), G.Rotator(roll=0.0, pitch=90.0, yaw=math.degrees(math.atan2(ry, rx)) + 90.0))
    tc = t.get_component_by_class(unreal.TextRenderComponent)
    tc.set_editor_property('text', unreal.Text('%s\nTeam %s' % (TYPE_NAMES.get(s['type'], s['type']), s['team'])))
    tc.set_editor_property('world_size', 220.0 * SCALE)
    tc.set_editor_property('horizontal_alignment', unreal.HorizTextAligment.EHTA_CENTER)
    tc.set_editor_property('vertical_alignment', unreal.VerticalTextAligment.EVRTA_TEXT_CENTER)
    tc.set_editor_property('text_render_color', unreal.Color(255, 255, 255, 255))
    t.set_actor_label(s['id'] + '_Label')
    t.set_folder_path(ROOT + '/Structures')

# ---------------------------------------------------------------- harvester spots
spot_cls = unreal.load_class(None, SPOT_BP + '.BP_HarvesterSpot_C')
TEAM = {'A': 0, 'B': 1, 'C': 2}
KIND = {'First': 0, 'Second': 1, 'Third': 2}
res['spots'] = []
for sp in L['harvester_spots']:
    on = 'ground'; z = G0
    if inside(sp['center'], L['plateau']):
        on = 'centre'; z = G0 + cm(H['plateau'])
    for h in L['hills']:
        if inside(sp['center'], h['poly']):
            on = h['id']; z = G0 + cm(H['hills'])
    a = eas.spawn_actor_from_class(spot_cls, G.Vector(sp['center'][0] * S, sp['center'][1] * S, z), G.Rotator(roll=0.0, pitch=0.0, yaw=sp['yaw']))
    # Python can't hold a Blueprint enum's value, so Team and Kind go through the editor's property tool (entries NewEnumerator0..2)
    await call_tool('EditorToolset.ObjectToolset.SetProperties', instance={'refPath': a.get_path_name()},
                    values=json.dumps({'Team': 'NewEnumerator%d' % TEAM[sp['team']], 'Kind': 'NewEnumerator%d' % KIND[sp['kind'].split(' ')[0]],
                                       'LengthCm': sp['length'] * S, 'WidthCm': sp['width'] * S}))
    a.set_actor_label(sp['id'])
    a.set_folder_path(ROOT + '/HarvesterSpots')
    # all four corners on what the centre stands on?
    ya = math.radians(sp['yaw']); cx, cy = sp['center']
    corners = [(cx + i * sp['length'] / 2 * math.cos(ya) - j * sp['width'] / 2 * math.sin(ya), cy + i * sp['length'] / 2 * math.sin(ya) + j * sp['width'] / 2 * math.cos(ya)) for i in (-1, 1) for j in (-1, 1)]
    base = L['plateau'] if on == 'centre' else None
    res['spots'].append({'id': sp['id'], 'on': on, 'corners_on_it': None if base is None else sum(inside(q, base) for q in corners)})

# ---------------------------------------------------------------- team starts
res['starts'] = []
for st in L['team_starts']:
    a = eas.spawn_actor_from_class(unreal.PlayerStart, G.Vector(st['center'][0] * S, st['center'][1] * S, G0 + 92.0), G.Rotator(roll=0.0, pitch=0.0, yaw=st['yaw']))
    tag = 'Team' + st['team']
    a.set_editor_property('tags', [tag])
    a.set_editor_property('player_start_tag', tag)
    a.set_actor_label(st['id'])
    a.set_folder_path(ROOT + '/Starts')
    to_c = math.degrees(math.atan2(-st['center'][1], -st['center'][0])) % 360
    res['starts'].append({'id': st['id'], 'yaw': st['yaw'], 'yaw_to_centre': round(to_c, 2)})

res['actors_in_map01'] = sum(1 for a in eas.get_all_level_actors() if str(a.get_folder_path()).split('/')[0] == ROOT)
RESULT = res
