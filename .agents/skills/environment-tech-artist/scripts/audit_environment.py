"""Read the current scene and a JSON inventory. No selection, edits, saves or exports."""
import argparse
import json
import math
from pathlib import Path
import re
import sys

import bmesh
import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

scene = bpy.context.scene
cm = 100.0 * scene.unit_settings.scale_length
dg = bpy.context.evaluated_depsgraph_get()
rows = []
tolerance = 0.1
images = {}
seen = set()


def record(subject, kind, measure):
    row = dict(name=subject, kind=kind, failures=[], review=[])
    rows.append(row)
    try:
        measure(row)
    except Exception as exc:
        row["failures"].append(f"{type(exc).__name__}: {exc}")
    row["status"] = "FAIL" if row["failures"] else ("REVIEW" if row["review"] else "PASS")


def check(row, ok, reason):
    if not ok:
        row["failures"].append(reason)


def close(a, b):
    return len(a) == len(b) and all(abs(x-y) <= tolerance for x, y in zip(a, b))


def world(obj):
    # Hidden, unevaluated LODs can retain an out-of-date matrix_world.
    if obj.name in bpy.context.view_layer.objects and obj.visible_get():
        return obj.evaluated_get(dg).matrix_world.copy()
    if obj.constraints or obj.animation_data or (obj.parent and obj.parent_type != "OBJECT"):
        raise ValueError(f"Enable hidden driven object {obj.name} for its transform audit")
    if obj.parent:
        return world(obj.parent) @ obj.matrix_parent_inverse @ obj.matrix_basis
    return obj.matrix_basis.copy()


def point(name):
    return world(scene.objects[name]).translation * cm


def measure_mesh(obj, measure):
    if obj.type != "MESH":
        raise TypeError("Expected a mesh")
    if obj.modifiers or obj.data.shape_keys:
        if obj.name not in bpy.context.view_layer.objects or not obj.visible_get():
            raise ValueError("Enable this modified mesh in an audit copy to evaluate it")
        if any(m.show_viewport != m.show_render for m in obj.modifiers):
            raise ValueError("Resolve different viewport and render modifier settings in an audit copy")
        target = obj.evaluated_get(dg)
        mesh = target.to_mesh(preserve_all_data_layers=True, depsgraph=dg)
        try:
            measure(mesh, "evaluated")
        finally:
            target.to_mesh_clear()
    else:
        measure(obj.data, "stored")


def topology(row, mesh, solid):
    bm = bmesh.new()
    try:
        bm.from_mesh(mesh)
        check(row, bool(bm.faces), "No faces")
        check(row, all(v.link_faces for v in bm.verts), "Loose vertices")
        check(row, all(e.link_faces for e in bm.edges), "Loose edges")
        check(row, all(math.isfinite(x) for v in bm.verts for x in v.co), "Nonfinite position")
        check(row, all(f.calc_area()*cm*cm > 1e-8 for f in bm.faces), "Degenerate face")
        row["open_edges"] = sum(e.is_boundary for e in bm.edges)
        check(row, all((e.is_manifold and e.is_contiguous) or
                       (not solid and e.is_boundary) for e in bm.edges),
              "Invalid winding, boundary or non-manifold edge for the declared surface")
        if solid:
            check(row, all(v.is_manifold for v in bm.verts), "Non-manifold solid vertex")
            remaining = set(bm.faces)
            volumes = []
            while remaining:
                todo = [remaining.pop()]
                shell = []
                while todo:
                    face = todo.pop()
                    shell.append(face)
                    for e in face.edges:
                        for f in e.link_faces:
                            if f in remaining:
                                remaining.remove(f)
                                todo.append(f)
                volume = 0.0
                for face in shell:
                    v = [p.co for p in face.verts]
                    for i in range(1, len(v)-1):
                        volume += v[0].dot(v[i].cross(v[i+1])) / 6.0
                volumes.append(volume * cm**3)
            row["shells"] = len(volumes)
            check(row, all(v > 1e-8 for v in volumes), "Inverted or flat shell")
    finally:
        bm.free()


def check_box(row, name):
    def inspect(m, mode):
        detail = {"failures": []}
        topology(detail, m, True)
        row["failures"].extend(f"{name}: {s}" for s in detail["failures"])
        mat = world(obj)
        verts = [mat @ v.co for v in m.vertices]
        # Distances from one corner of a rectangular box correspond to all
        # combinations of three perpendicular edge vectors. Allow split quads.
        if len(verts) != 8 or detail.get("shells") != 1:
            check(row, False, f"{name}: expected an eight-corner UCX box")
            return
        from itertools import combinations
        tol = 1e-5
        points = [v - verts[0] for v in verts]
        for a,b,c in combinations(points[1:], 3):
            if min(a.length,b.length,c.length) < tol:
                continue
            if any(abs(u.normalized().dot(v.normalized())) > 1e-4 for u,v in combinations([a,b,c], 2)):
                continue
            if all(min((p-q).length for q in points) < tol for p in (a+b,a+c,b+c,a+b+c)):
                return
        check(row, False, f"{name}: corners do not form a rectangular box")
    obj = scene.objects[name]
    check(row, world(obj).to_3x3().determinant() > 0, f"{name}: reflected or flat collision")
    measure_mesh(obj, inspect)


def wind_islands(m, material):
    """Split the selected faces by shared vertex. Keep loop IDs for corner data."""
    if not material or material not in m.materials:
        raise ValueError(f"Missing sprig material {material!r}")
    links = {}
    corners = {}
    for face in m.polygons:
        if m.materials[face.material_index].name != material:
            continue
        start = face.vertices[0]
        for i in face.loop_indices:
            v = m.loops[i].vertex_index
            links.setdefault(start, set()).add(v)
            links.setdefault(v, set()).add(start)
            corners.setdefault(v, []).append(i)
    if not links:
        raise ValueError("No sprigs in selected material")
    for start in sorted(links):
        if start not in links:
            continue
        todo, island = [start], []
        while todo:
            v = todo.pop()
            if v in links:
                island.extend(corners[v])
                todo.extend(links.pop(v))
        yield start, island


def wind_endpoints(obj, m, spec):
    """Find attachment and free ends independently of the weights under test."""
    if "anchor_group" in spec or "tip_group" in spec:
        if "uv" in spec or "anchor_at" in spec:
            raise ValueError("Use either named wind groups or a sprig UV direction")
        def members(key):
            index = obj.vertex_groups[spec[key]].index
            return {v.index for v in m.vertices
                    if any(g.group == index and g.weight > 0 for g in v.groups)}
        pinned, free = members("anchor_group"), members("tip_group")
        if not pinned or not free or pinned & free:
            raise ValueError("Expected distinct nonempty wind anchor and tip groups")
        def ends(loops):
            return [[i for i in loops if m.loops[i].vertex_index in group]
                    for group in (pinned, free)]
    else:
        axis = {"min_u": 0, "max_u": 0, "min_v": 1, "max_v": 1}[spec["anchor_at"]]
        uv = m.uv_layers[spec["uv"]].data
        sign = 1 if spec["anchor_at"].startswith("min") else -1
        def ends(loops):
            coords = {i: sign * uv[i].uv[axis] for i in loops}
            lo, hi = min(coords.values()), max(coords.values())
            if hi-lo <= 1e-8:
                raise ValueError("Sprig has no UV span on the declared axis")
            return [[i for i, t in coords.items() if abs(t-end) <= 1e-8] for end in (lo, hi)]
    return ends


def wind_check(row, m, spec, obj=None):
    mode = spec.get("mode", "ground")
    row["wind_mode"] = mode
    if mode not in {"ground", "sprigs", "static"}:
        raise ValueError("Unknown wind mode")
    if mode != "sprigs" and any(k in spec for k in ("tip_min","anchor_at","anchor_group",
                                                    "tip_group","phase_channel")):
        raise ValueError("Sprig endpoint and phase checks require mode sprigs")
    a = m.attributes.get(spec["attribute"])
    if a is None:
        raise ValueError("Missing wind attribute " + spec["attribute"])
    if a.domain not in {"POINT","CORNER"}:
        raise ValueError("Expected a point or corner wind attribute")
    row["wind_attribute"] = [a.name, a.domain, a.data_type]
    for key in ("domain", "data_type"):
        if key in spec:
            check(row, spec[key] == getattr(a, key), "Unexpected wind " + key)
    def values(channel):
        if type(channel) is not int or not 0 <= channel <= 3:
            raise ValueError("Expected a zero-based wind channel from 0 to 3")
        if a.data_type in {"BYTE_COLOR", "FLOAT_COLOR"}:
            data = [d.color[channel] for d in a.data]
        elif a.data_type == "FLOAT" and channel == 0:
            data = [d.value for d in a.data]
        else:
            raise ValueError("Expected float (channel 0) or colour wind data")
        if not data or not all(math.isfinite(x) and 0 <= x <= 1 for x in data):
            raise ValueError(f"Wind channel {channel} empty, nonfinite or outside 0–1")
        return data
    channel = spec.get("channel", 0)
    vals = values(channel)
    row["wind_range"] = [round(min(vals),4), round(max(vals),4)]
    limit = spec.get("root_max", 0 if mode == "static" else 0.01)
    if not 0 <= limit < 1:
        raise ValueError("Expected root_max in [0, 1)")
    if mode == "static":
        check(row, max(vals) <= limit, "Static foliage has moving weights")
        return
    if mode == "sprigs":
        ends = wind_endpoints(obj, m, spec)
        floor = spec["tip_min"]
        if not limit < floor <= 1:
            raise ValueError("tip_min must exceed root_max and be at most 1")
        def ix(i):
            return i if a.domain == "CORNER" else m.loops[i].vertex_index
        phases = None
        if "phase_channel" in spec:
            if spec["phase_channel"] == channel:
                raise ValueError("Wind weight and phase require distinct channels")
            phases = values(spec["phase_channel"])
            row["wind_phases"] = []
        maxima, minima = [], []
        for start, loops in wind_islands(m, spec["material"]):
            tag = f"Sprig at vertex {start}"
            root, tip = ends(loops)
            if not root or not tip:
                raise ValueError(tag + " missing a wind anchor or tip")
            maxima.append(max(vals[ix(i)] for i in root))
            minima.append(min(vals[ix(i)] for i in tip))
            check(row, maxima[-1] <= limit, f"{tag} anchor moves ({maxima[-1]:.5g})")
            check(row, minima[-1] >= floor, f"{tag} tip too stiff ({minima[-1]:.5g})")
            if phases is not None:
                phase = [phases[ix(i)] for i in loops]
                check(row, max(phase)-min(phase) <= 1e-6, tag + " has split phase")
                row["wind_phases"].append(min(phase))
        row.update(wind_sprigs=len(maxima), root_max=max(maxima), tip_min=min(minima))
        return
    zs = [v.co.z * cm for v in m.vertices]
    if a.domain == "CORNER":
        zs = [zs[loop.vertex_index] for loop in m.loops]
    band = spec.get("root_band_cm",1.0)
    if not math.isfinite(band) or band < 0:
        raise ValueError("Expected finite nonnegative root_band_cm")
    base = min(zs)
    roots = [x for x,z in zip(vals,zs) if z <= base+band]
    row["root_max"] = round(max(roots),4)
    check(row, max(roots) <= limit, "Wind moves the root")
    check(row, max(vals) > limit, "Wind has no moving tips")


def render_mesh(row, asset, level):
    name = level["object"]
    obj = scene.objects[name]
    family = asset["kind"]
    if family not in {"kit","foliage","prop"}:
        raise ValueError("Unknown asset kind")
    check(row, name not in seen, "Duplicate entry")
    seen.add(name)
    check(row, not name.startswith("UCX_"), "A collision mesh was listed as visible")
    check(row, world(obj).to_3x3().determinant() > 0, "Negative or zero determinant")
    check(row, max(abs(abs(v)-1.0) for v in world(obj).to_scale()) < 1e-5,
          "Scale is not applied on this export piece")
    if family == "kit":
        check(row, name.startswith("SM_Kit_"), "Kit naming mismatch")
    solid = asset.get("solid", family != "foliage")
    row["origin_cm"] = [round(v,3) for v in point(name)]
    if "origin_cm" in asset:
        check(row, close(point(name), asset["origin_cm"]), "Placement origin mismatch")
    if "pivot_cm" not in asset:
        row["review"].append("Confirm local pivot against the contact datum")
    if family == "foliage" and "wind" not in asset:
        row["review"].append("Check the wind source or document a static plant")

    def inspect(m, mode):
        row["mode"] = mode
        topology(row, m, solid)
        m.calc_loop_triangles()
        tris = len(m.loop_triangles)
        row.update(triangles=tris, vertices=len(m.vertices), slots=len(m.materials))
        check(row, all(t.area*cm*cm > 1e-8 for t in m.loop_triangles), "Zero area triangle")
        if "under" in level and "max" in level:
            raise ValueError("Provide either an exclusive under or inclusive max")
        if "under" in level:
            row["limit"] = "< " + str(level["under"])
            check(row, tris < level["under"], "Exclusive triangle limit exceeded or reached")
        elif "max" in level:
            row["limit"] = "<= " + str(level["max"])
            check(row, tris <= level["max"], "Triangle limit exceeded")
        else:
            row["review"].append("No approved triangle limit supplied")
        check(row, bool(m.materials) and all(m.materials), "Missing material slot")
        materials = [s.name if s else None for s in m.materials]
        row["materials"] = materials
        if "materials" in asset:
            check(row, materials == asset["materials"], "Material order mismatch")
        if "slot_max" in asset:
            check(row,len(materials) <= asset["slot_max"],"Too many material slots")
        lo = [min(v.co[k] for v in m.vertices)*cm for k in range(3)]
        hi = [max(v.co[k] for v in m.vertices)*cm for k in range(3)]
        dims = [b-a for a,b in zip(lo,hi)]
        row["dimensions_cm"] = [round(x,4) for x in dims]
        row["pivot_cm"] = [round(-x,4) for x in lo]
        if "pivot_cm" in asset:
            check(row, close([-x for x in lo], asset["pivot_cm"]), "Local pivot mismatch")
        if "size_cm" in asset:
            check(row, close(dims,asset["size_cm"]), "Size mismatch")
        row["uv"] = [u.name for u in m.uv_layers]
        check(row, bool(row["uv"]), "Missing UV data")
        if "uv" in asset:
            check(row, row["uv"] == asset["uv"], "UV layer names or order changed")
        for uv in m.uv_layers:
            tex = [tuple(d.uv) for d in uv.data]
            check(row, all(math.isfinite(x) for v in tex for x in v), uv.name+" is nonfinite")
            if uv.name in asset.get("in_tile", []):
                check(row,all(-1e-6 <= x <= 1.000001 for v in tex for x in v),
                      uv.name+" extends outside the required tile")
            if uv.name == asset.get("base_uv", row["uv"][0]):
                areas = []
                for t in m.loop_triangles:
                    a,b,c = (tex[i] for i in t.loops)
                    areas.append(abs((b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]))/2)
                check(row,min(areas)>1e-12,uv.name+" has a collapsed triangle")
                if "atlas" in asset:
                    w,h = images[asset["atlas"]]
                    area = sum(t.area for t in m.loop_triangles)*cm*cm
                    row["rms_texels_per_cm"] = round(math.sqrt(sum(areas)*w*h/area),3)
        required = set(asset.get("in_tile",[]))
        if "base_uv" in asset:
            required.add(asset["base_uv"])
        check(row,required.issubset(row["uv"]), "Missing a required UV channel")
        if "wind" in asset:
            wind_check(row, m, asset["wind"], obj)
        if "wind_sprigs" in level:
            count = level["wind_sprigs"]
            check(row, type(count) is int and count == row.get("wind_sprigs"),
                  f"Expected {count} wind sprigs, found {row.get('wind_sprigs')}")
    measure_mesh(obj,inspect)

def group(row, asset, levels):
    if not levels:
        raise ValueError("No LODs listed")
    if any("triangles" not in r or "materials" not in r for r in levels):
        raise ValueError("Incomplete mesh measurements, see individual rows")
    check(row, all(not r["failures"] for r in levels), "One or more levels failed")
    first = levels[0]
    for prev, cur in zip(levels, levels[1:]):
        if "wind" in asset:
            check(row, cur.get("wind_attribute") == first.get("wind_attribute"),
                  cur["name"] + " wind storage differs from first LOD")
            if "wind_phases" in first:
                # Match surviving phase values one-to-one, allowing dropped cards.
                base = iter(sorted(first["wind_phases"]))
                for phase in sorted(cur.get("wind_phases", [])):
                    candidate = next((p for p in base if p >= phase-1e-6), None)
                    if candidate is None or candidate > phase+1e-6:
                        check(row, False, f"{cur['name']} phase {phase:.7g} absent or overused vs first LOD")
                        break
        check(row, cur["triangles"] < prev["triangles"], "LOD fails to reduce triangle count")
        if cur["materials"] != first["materials"]:
            row["review"].append("Check deliberate section changes in "+cur["name"])
        if not close(cur["origin_cm"], first["origin_cm"]):
            row["review"].append("Check LOD placements and origin alignment")
    row["lod_triangles"] = [r["triangles"] for r in levels]
    if "instances" in asset:
        counts = asset["instances"]
        if len(counts) != len(levels) or any(type(c) is not int or c < 0 for c in counts):
            raise ValueError("Instances must have one nonnegative count per level")
        row["visible_triangles"] = sum(n*t for n,t in zip(counts,row["lod_triangles"]))
    mode = asset.get("collision")
    if mode is None:
        row["review"].append("No collision policy specified")
        return
    if mode not in {"boxes","none"}:
        raise ValueError("Use boxes or none. Check custom collision separately")
    base = asset.get("collision_base", re.sub(r"_LOD\d+$","",first["name"],flags=re.I))
    match = re.compile(r"^UCX_"+re.escape(base)+r"(?:_\d+)?$")
    names = sorted(o.name for o in scene.objects if match.fullmatch(o.name))
    row["ucx"] = names
    check(row, bool(names) == (mode == "boxes"), "Missing or unexpected UCX collision")
    if "box_count" in asset:
        check(row,len(names)==asset["box_count"],"Unexpected box count")
    for name in names:
        check_box(row,name)


def atlas(row, item):
    name = item["image"]
    im = bpy.data.images[name]
    if name in images:
        raise ValueError("Duplicate atlas")
    w,h = im.size
    if not w or not h:
        raise ValueError("Unreadable image")
    images[name] = (w,h)
    row.update(pixels=[w,h],channels=im.channels,space=im.colorspace_settings.name)
    if im.source == "FILE":
        p = Path(bpy.path.abspath(im.filepath,library=im.library))
        check(row, bool(im.packed_file) or p.is_file(), "Missing texture file")
    if "size" in item:
        check(row,[w,h]==item["size"], "Atlas dimensions differ")
    if "space" in item:
        check(row,row["space"]==item["space"], "Atlas colour space differs")
    fmt = item.get("format")
    if fmt is None:
        row["review"].append("Provide the intended BC format to estimate mip memory")
        return
    block = {"BC1":8,"BC4":8,"BC3":16,"BC5":16,"BC7":16}[fmt]
    size = 0
    while True:
        size += ((w+3)//4)*((h+3)//4)*block
        if w==h==1:
            break
        w,h = max(1,w//2),max(1,h//2)
    row.update(format=fmt, full_chain_bytes=size, mip_MiB=round(size/1048576,4))


def joint(row, item):
    a,b = (point(x) for x in item["markers"])
    row["gap_cm"] = round((a-b).length,5)
    check(row, (a-b).length <= item.get("tolerance_cm",tolerance),"Contact gap")


def route(row, item):
    a,b = (point(x) for x in item["markers"])
    d = a-b
    if d.length <= 1e-6:
        raise ValueError("Coincident route ends")
    angle = math.degrees(math.atan2(abs(d.z),math.hypot(d.x,d.y)))
    row["angle_deg"] = round(angle,3)
    check(row, angle <= item["max_deg"],"Route exceeds specified incline")
    row["review"].append("Verify swept capsule, steps, headroom and nav in engine")


def camera(row, item, agents):
    if not agents:
        raise ValueError("Provide --agents for the project camera check")
    table = {}
    for line in Path(agents).read_text(encoding="utf-8-sig").splitlines():
        if line.startswith("|"):
            fields = [c.strip() for c in line.strip("|").split("|")]
            if len(fields)==2:
                table[fields[0]] = [float(s) for s in re.findall(r"\d+(?:\.\d+)?", fields[1])]
    def number(key):
        return table[key][0]
    width, height = table["Frame"]
    r = scene.render
    check(row,(r.resolution_x,r.resolution_y)==(width,height)
          and r.resolution_percentage==100 and r.pixel_aspect_x==r.pixel_aspect_y
          and not r.use_border,"Check gameplay resolution, crop or pixel aspect")
    target = scene.objects[item["object"]].evaluated_get(dg)
    cam = target.data
    check(row,target.type=="CAMERA" and cam.type=="PERSP" and cam.sensor_fit=="VERTICAL",
          "Use perspective with vertical sensor fit")
    check(row,abs(cam.shift_x)+abs(cam.shift_y)<1e-6,"Camera shift")
    row["vertical_fov"] = round(math.degrees(cam.angle_y),4)
    check(row,abs(math.degrees(cam.angle_y)-number("Vertical field of view"))<.01,"Vertical FOV")
    grid = math.radians(item.get("grid_deg",0) + item.get("side",1)*number("Heading relative to the map grid"))
    forward = Vector((math.cos(grid), math.sin(grid), 0))
    up = Vector((0,0,1))
    start = point(item["anchor"])
    expected = start+100*(up*number("Height above feet")-forward*number("Distance behind feet"))
    aim = start+100*(up*number("Aim height")+forward*number("Aim ahead of feet"))
    err = (target.matrix_world.translation*cm-expected).length
    row["position_error_cm"] = round(err,4)
    check(row, err <= tolerance,"Camera position")
    rot = target.matrix_world.to_quaternion()
    check(row,(rot @ Vector((0,0,-1))).angle(aim-expected)<math.radians(.05),"Camera aim")
    check(row,abs((rot @ Vector((1,0,0))).z)<.0008,"Camera roll")
    if "proxy_m" in item:
        h = item["proxy_m"]
        a = world_to_camera_view(scene,target,start/cm)
        b = world_to_camera_view(scene,target,(start+up*h*100)/cm)
        row["standing_proxy_px"] = round(abs(b.y-a.y)*height,1)
        check(row,a.z>0 and b.z>0 and all(0<=c<=1 for c in [a.x,a.y,b.x,b.y]),"Proxy off camera")
    if not scene.camera or scene.camera.name!=target.name:
        row["review"].append("Checked named camera is not active")


def main():
    global tolerance
    p = argparse.ArgumentParser()
    p.add_argument("inventory",type=Path)
    p.add_argument("--agents",type=Path)
    p.add_argument("--out",type=Path)
    args = p.parse_args(sys.argv[sys.argv.index("--")+1:])
    spec = json.loads(args.inventory.read_text(encoding="utf-8-sig"))
    tolerance = float(spec.get("tolerance_cm",tolerance))
    if not math.isfinite(tolerance) or tolerance < 0:
        raise ValueError("Invalid centimetre tolerance")
    if not spec.get("assets"):
        raise ValueError("An explicit asset inventory is required")
    if set(spec)-{"assets","atlases","camera","joins","routes","tolerance_cm","include_prefixes"}:
        raise ValueError("Unexpected top-level inventory key")
    if "camera" in spec:
        item = spec["camera"]
        record(item["object"], "game_camera", lambda r: camera(r,item,args.agents))
    for item in spec.get("atlases",[]):
        record(item["image"], "atlas", lambda r: atlas(r,item))
    for asset in spec["assets"]:
        start = len(rows)
        for level in asset["levels"]:
            record(level["object"],asset["kind"],lambda r: render_mesh(r,asset,level))
        lods = rows[start:]
        record(asset["name"],"set",lambda r: group(r,asset,lods))
    for key,fn in [("joins",joint),("routes",route)]:
        for item in spec.get(key,[]):
            record(item["name"],key,lambda r: fn(r,item))
    if spec.get("include_prefixes"):
        prefixes = tuple(spec["include_prefixes"])
        missing = sorted(o.name for o in scene.objects if o.type=="MESH"
                         and o.name.startswith(prefixes) and o.name not in seen)
        record("Inventory","coverage",lambda r: check(r,not missing,f"Unlisted meshes {missing}"))
    totals = {s:sum(r["status"]==s for r in rows) for s in ("PASS","REVIEW","FAIL")}
    result = {"file": Path(bpy.data.filepath).name, "scene": scene.name,
              "blender":bpy.app.version_string, "cm_per_blender_unit":cm,
              "tolerance_cm":tolerance,"counts":totals, "rows":rows,
              "manual":["Visual seam test, palette and gameplay readability",
                        "UV padding, mask contents, mip bleed and LOD transitions",
                        "Engine collision and navigation, instancing, wind, overdraw and frame cost"]}
    report = json.dumps(result, indent=2, allow_nan=False)
    if args.out:
        with args.out.open("x",encoding="utf-8") as f:
            f.write(report+"\n")
    else:
        print(report)
    for r in rows:
        print(r["status"], r["kind"], r["name"], *r["failures"], *r["review"])
    print("Environment audit",totals,flush=True)
    if totals["FAIL"]:
        raise RuntimeError("One or more environment checks failed")


if __name__ == "__main__":
    main()

