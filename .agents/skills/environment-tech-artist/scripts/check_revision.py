"""Fingerprint a saved Blender inventory or compare two JSON records. Never saves a scene."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import sys


def load(path):
    def unique(items):
        data = dict(items)
        if len(items) != len(data):
            raise ValueError(f"{path}: duplicate key")
        return data
    data = json.loads(path.read_text(encoding="utf-8-sig"), object_pairs_hook=unique)
    json.dumps(data, allow_nan=False)
    if not isinstance(data, dict) or not data:
        raise ValueError(f"{path}: expected a nonempty object")
    return data


def snapshot(path):
    import bpy
    import numpy as np
    spec = load(path)
    scene = bpy.context.scene
    dg = bpy.context.evaluated_depsgraph_get()
    if not bpy.data.filepath or not spec["assets"]:
        raise ValueError("A saved file and at least one asset are required")

    def fingerprint(seq, field, size, dtype="<f4"):
        buf = np.empty(size * len(seq), dtype)
        seq.foreach_get(field, buf)
        if not np.isfinite(buf).all():
            raise ValueError(f"Nonfinite {field}")
        buf[buf == 0] = 0  # normalise signed zero
        return hashlib.sha256(buf.tobytes()).hexdigest()

    def matrix(o):
        if o.name in bpy.context.view_layer.objects and o.visible_get():
            return o.evaluated_get(dg).matrix_world
        if o.constraints or o.animation_data or (o.parent and o.parent_type != "OBJECT"):
            raise ValueError(f"{o.name}: unhide driven object for audit")
        if o.parent:
            return matrix(o.parent) @ o.matrix_parent_inverse @ o.matrix_basis
        return o.matrix_basis

    def capture(name):
        o = scene.objects[name]
        if o.type != "MESH":
            raise ValueError(f"{name}: mesh required")
        if o.modifiers and not o.visible_get():
            raise ValueError(f"{name}: enable hidden modifiers or audit baked output")
        obj = o.evaluated_get(dg) if o.visible_get() else o
        mesh = obj.to_mesh(preserve_all_data_layers=True, depsgraph=dg)
        try:
            if not len(mesh.polygons):
                raise ValueError(f"{name}: no faces")
            uv = [{"name": layer.name, "data": fingerprint(layer.data, "uv", 2),
                   "render": layer.active_render} for layer in mesh.uv_layers]
            colors = {a.name: [a.domain, a.data_type, fingerprint(a.data, "color", 4)]
                      for a in mesh.color_attributes}
            return dict(name=name, matrix=[list(a) for a in matrix(o)],
                        vertices=len(mesh.vertices), triangles=len(mesh.loop_triangles),
                        positions=fingerprint(mesh.vertices, "co", 3),
                        topology=fingerprint(mesh.loops, "vertex_index", 1, "<i4"),
                        boundaries=fingerprint(mesh.polygons, "loop_start", 1, "<i4"),
                        normals=fingerprint(mesh.corner_normals, "vector", 3),
                        sections=fingerprint(mesh.polygons, "material_index", 1, "<i4"),
                        slots=[x.material.name if x.material else None for x in obj.material_slots],
                        uv=uv, colors=colors)
        finally:
            obj.to_mesh_clear()

    found, result = set(), {}
    for entry in spec["assets"]:
        name = entry["name"]
        names = [l["object"] for l in entry["levels"]]
        if not names or name in result or len(set(names)) != len(names) or found.intersection(names):
            raise ValueError(f"{name}: empty or duplicate asset or LOD")
        found.update(names)
        base = entry.get("collision_base", re.sub(r"_LOD\d+$", "", names[0], flags=re.I))
        pattern = re.compile(r"UCX_"+re.escape(base)+r"(?:_\d+)?$", re.I)
        shapes = sorted(o.name for o in scene.objects if pattern.fullmatch(o.name))
        result[name] = dict(levels=[capture(n) for n in names], collision={n:capture(n) for n in shapes})
    prefixes = tuple(spec.get("include_prefixes", []))
    omitted = sorted(o.name for o in scene.objects if o.type == "MESH" and
                     o.name.startswith(prefixes) and o.name not in found)
    if omitted:
        raise ValueError(f"Inventory omitted {omitted}")
    protected = {}
    for key, rel in spec.get("protect_files", {}).items():
        hasher = hashlib.sha256()
        with (path.parent/rel).open("rb") as file:
            for chunk in iter(lambda: file.read(1048576), b""):
                hasher.update(chunk)
        protected[key] = hasher.hexdigest()
    return dict(schema=1, blender=bpy.app.version_string, cm_per_unit=100*scene.unit_settings.scale_length,
                assets=result, files=protected)


def compare(a, b, spec):
    """Fail closed. Each allowed replacement must have both expected endpoint values."""
    changes, permitted = [], []
    allowed = spec.get("replace", [])
    if set(spec) - {"replace", "append_uv"} or not isinstance(allowed, list):
        raise ValueError("Unexpected contract fields")
    used = set()
    absent = object()
    appends = spec.get("append_uv", {})
    if not isinstance(appends,dict) or set(appends) - set(a.get("assets", {})):
        raise ValueError("Unknown UV target")
    for asset, layers in appends.items():
        if (not isinstance(layers, list) or not layers or
                not all(isinstance(s,str) and s for s in layers) or len(layers) != len(set(layers))):
            raise ValueError("Expected distinct appended UV names")
        for data in (a,b):
            levels = data.get("assets",{}).get(asset,{}).get("levels",[])
            if not isinstance(levels,list) or not levels or not all(isinstance(l.get("uv"),list) for l in levels):
                changes.append(dict(missing_uv_target=asset))

    def walk(x, y, path):
        if type(x) is type(y) and isinstance(x, dict):
            for k in sorted(x.keys() | y.keys()):
                walk(x.get(k,absent), y.get(k,absent), path+[k])
        elif isinstance(x, list) and isinstance(y, list):
            if (len(path)==5 and path[0]=="assets" and path[2]=="levels"
                    and path[4]=="uv" and path[1] in appends):
                wanted = appends[path[1]]
                if [d["name"] for d in y[len(x):]] == wanted:
                    permitted.append(dict(path=path, added=wanted))
                    y = y[:len(x)]
                else:
                    changes.append(dict(path=path, expected_append=wanted))
            for i in range(max(len(x), len(y))):
                walk(x[i] if i<len(x) else absent,y[i] if i<len(y) else absent,path+[i])
        elif type(x) is not type(y) or x != y:
            if absent is not x and absent is not y:
                for i, change in enumerate(allowed):
                    if (json.dumps(change,sort_keys=True,allow_nan=False) ==
                            json.dumps(dict(path=path,before=x,after=y),sort_keys=True,allow_nan=False)):
                        used.add(i)
                        permitted.append(change)
                        return
            changes.append(dict(path=path, before=x if x is not absent else "<absent>",
                                after=y if y is not absent else "<absent>"))
    walk(a,b,[])
    for i,rule in enumerate(allowed):
        if i not in used:
            changes.append(dict(unmatched_rule=rule))
    return dict(status="FAIL" if changes else "PASS", unexpected=changes, approved=permitted)


if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    subs=p.add_subparsers(dest="command", required=True)
    capture=subs.add_parser("snapshot")
    capture.add_argument("inventory", type=Path)
    diff=subs.add_parser("compare")
    diff.add_argument("before", type=Path)
    diff.add_argument("after", type=Path)
    diff.add_argument("--contract", type=Path)
    for parser in (capture,diff):
        parser.add_argument("--out",type=Path,required=True)
    args=p.parse_args(sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else None)
    if args.command=="snapshot":
        record=snapshot(args.inventory)
    else:
        record=compare(load(args.before),load(args.after),load(args.contract) if args.contract else {})
    body=json.dumps(record,indent=2,allow_nan=False)
    with args.out.open("x", encoding="utf-8") as file:
        file.write(body+"\n")
    print(args.command,args.out)
    if record.get("unexpected"):
        raise RuntimeError(f'{len(record["unexpected"])} unapproved differences')
