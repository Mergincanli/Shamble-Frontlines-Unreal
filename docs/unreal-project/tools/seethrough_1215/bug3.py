# Bug 3: B031's collision gap. Which mesh, where the gap is (in the wall's own frame), and whether every copy has it.
# Traces only against each wall's own component (simple and complex), in the editor world. Nothing is changed.
import unreal, json, math
out = {}
w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_editor_world()
acts = unreal.GameplayStatics.get_all_actors_of_class(w, unreal.StaticMeshActor)
b031 = [a for a in acts if a.get_actor_label().startswith('B031')][0]
sm = b031.static_mesh_component.get_editor_property('static_mesh')
out['mesh'] = sm.get_path_name()
bs = sm.get_editor_property('body_setup')
out['collision_trace_flag'] = str(bs.get_editor_property('collision_trace_flag'))
ag = bs.get_editor_property('agg_geom')
out['simple_shapes'] = {k: len(ag.get_editor_property(k)) for k in ('box_elems', 'convex_elems', 'sphyl_elems', 'sphere_elems')}
boxes = []
for b in ag.get_editor_property('box_elems'):
    c = b.get_editor_property('center'); boxes.append([round(c.x), round(c.y), round(c.z), round(b.get_editor_property('x')), round(b.get_editor_property('y')), round(b.get_editor_property('z'))])
out['boxes_center_and_size'] = boxes
cv = []
for e in ag.get_editor_property('convex_elems'):
    try:
        bb = e.get_editor_property('elem_box')
        cv.append([round(bb.min.x), round(bb.max.x), round(bb.min.y), round(bb.max.y), round(bb.min.z), round(bb.max.z)])
    except Exception as ex:
        cv.append('box n/a')
out['convex_bounds_x0x1_y0y1_z0z1_n'] = cv
try:
    sme = unreal.get_editor_subsystem(unreal.StaticMeshEditorSubsystem)
    n = sm.get_num_sections(0)
    out['sections_collision'] = [sme.is_section_collision_enabled(sm, 0, i) for i in range(n)]
    out['section_materials'] = [str(sm.get_material(sm.get_section_info_map().get(0, i).material_index).get_name()) if False else None for i in range(0)]
except Exception as e:
    out['sections_collision'] = 'n/a: ' + str(e)[:120]
b = sm.get_bounding_box()
out['mesh_bounds_min_max'] = [[round(v) for v in b.min.to_tuple()], [round(v) for v in b.max.to_tuple()]]

def grid(actor, complex_):
    # along the wall (local x 0..400 step 10) and up (z 5..345 step 10): trace from 40 cm outside to 80 cm inside, this component only
    c = actor.static_mesh_component
    o = actor.get_actor_location(); yaw = math.radians(actor.get_actor_rotation().yaw)
    dx = unreal.Vector(math.cos(yaw), math.sin(yaw), 0); nrm = unreal.Vector(-math.sin(yaw), math.cos(yaw), 0)
    open_cells = []
    for i in range(0, 41):
        x = i * 10.0
        for k in range(0, 35):
            z = 5.0 + k * 10.0
            p = o + dx * x + unreal.Vector(0, 0, z)
            r = c.line_trace_component(p + nrm * 40.0, p - nrm * 80.0, complex_, False, False)
            hit = (r[0] if isinstance(r[0], bool) else True) if isinstance(r, tuple) else bool(r)
            if not hit:
                open_cells.append((int(x), int(z)))
    return open_cells

def runs(cells):
    # group open cells into rectangles by x runs per z band
    by_x = {}
    for x, z in cells:
        by_x.setdefault(x, []).append(z)
    xs = sorted(by_x)
    groups = []
    for x in xs:
        zs = sorted(by_x[x]); span = (zs[0], zs[-1])
        if groups and groups[-1]['x1'] == x - 10 and abs(groups[-1]['z'][0] - span[0]) <= 20 and abs(groups[-1]['z'][1] - span[1]) <= 20:
            groups[-1]['x1'] = x
        else:
            groups.append({'x0': x, 'x1': x, 'z': span})
    return groups

copies = [a for a in acts if a.static_mesh_component and a.static_mesh_component.get_editor_property('static_mesh') == sm]
out['copies'] = []
for a in copies:
    s = runs(grid(a, False)); cx = runs(grid(a, True))
    par = a.get_attach_parent_actor()
    out['copies'].append({'label': a.get_actor_label(), 'house': par.get_actor_label() if par else None, 'yaw': round(a.get_actor_rotation().yaw),
                          'scale': [round(v, 2) for v in a.get_actor_scale3d().to_tuple()], 'open_simple': s, 'open_complex': cx})
RESULT = out
