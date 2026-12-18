"""Find stamped neighbours, unstable LOD tags and repeated layouts. See references/repetition.md."""
import argparse
import json
import math
from pathlib import Path
import sys


def number(x):
    if type(x) not in (int, float) or not math.isfinite(x):
        raise ValueError(f"Expected a finite number, got {x!r}")
    return x


def extract(row):
    """Read connected, independently tagged islands on a Blender mesh."""
    import bpy
    ob = bpy.context.scene.objects[row["object"]]
    if ob.type != 'MESH' or ob.modifiers:
        raise ValueError(f'{ob.name}: use a baked mesh for tag extraction')
    m = ob.data
    layer = m.uv_layers[row["uv"]].data
    axis = {"U": 0, "V": 1}[row.get("axis", "V")]
    divisions = row["divisions"]
    steps = row["steps"]
    if not (type(divisions) is int and type(steps) is int and divisions >= 2*steps > 0):
        raise ValueError("Invalid tag encoding")
    parents = list(range(len(m.vertices)))
    def find(i):
        while parents[i] != i:
            parents[i] = parents[parents[i]]
            i = parents[i]
        return i
    codes = {}
    for face in m.polygons:
        raw = [layer[i].uv[axis] for i in face.loop_indices]
        raw = [abs(1-v if row.get("invert") else v)*divisions for v in raw]
        tag = round(raw[0])
        if any(abs(v-tag) > 0.001 for v in raw):
            raise ValueError(f"{ob.name} face {face.index}: mixed or off-grid tag")
        if not tag:
            continue
        verts = list(face.vertices)
        for v in verts:
            if codes.setdefault(v, tag) != tag:
                raise ValueError(f"{ob.name} vertex {v}: inconsistent tag")
            parents[find(v)] = find(verts[0])
    islands = {}
    for v in sorted(codes):
        islands.setdefault(find(v), []).append(v)
    out = []
    for vertices in islands.values():
        idx = vertices[0]
        family, variant = divmod(codes[idx], divisions)
        if variant >= 2*steps:
            raise ValueError(f"{ob.name}: invalid variant at {idx}")
        xyz = [list(m.vertices[v].co) for v in vertices]
        centre = [(min(a)+max(a))/2 for a in zip(*xyz)]
        out.append(dict(id=str(len(out)), point=centre, family=str(family),
                        angle=(variant % steps)*360/steps, mirror=variant >= steps))
    if not out:
        raise ValueError(f"{ob.name}: no tagged motifs")
    return out


def norm(v):
    point = tuple(map(number, v["point"]))
    if len(point) not in (2, 3) or type(v["mirror"]) is not bool:
        raise ValueError("Require a 2D or 3D point and a Boolean mirror")
    return str(v["id"]), point, (str(v["family"]), number(v["angle"]) % 360, v["mirror"])


def measure_marks(study, folder):
    """Test registered dark or light motif pixels against nearby flanks on each copy."""
    from PIL import Image
    dx,dy = study["offset_px"]
    if type(dx) is not int or type(dy) is not int or not (dx or dy):
        raise ValueError("Provide a nonzero integer offset across the stroke")
    threshold = number(study["min_contrast"])
    ink = study.get("ink","dark")
    if ink not in ("light","dark") or threshold <= 0:
        raise ValueError("Invalid mark polarity or threshold")
    hits, values = [], {}
    with Image.open(folder/study["image"]) as image:
        if list(image.size) != study["size"]:
            raise ValueError("Mark probes require the original frame size")
        gray = image.convert("L")
        for sample in study["copies"]:
            name = sample["name"]
            points = set(map(tuple,sample["pixels"]))
            if name in values or not points:
                raise ValueError("Require unique copies and nonempty stroke pixels")
            def at(x,y):
                if type(x) is not int or type(y) is not int or not (0 <= x < gray.width and 0 <= y < gray.height):
                    raise ValueError(f"{name}: mark sample outside frame or noninteger coordinate")
                return gray.getpixel((x,y))
            contrast = math.fsum((at(x-dx,y-dy)+at(x+dx,y+dy))*.5-at(x,y)
                                 for x,y in points)/len(points)
            if ink == "light":
                contrast = -contrast
            values[name] = dict(pixels=len(points),contrast=round(contrast,4))
            if contrast >= threshold:
                hits.append(name)
    if len(values)<2:
        raise ValueError("Supply at least two copies")
    return dict(name=study["name"],samples=values,detected=hits,threshold=threshold)


def inspect(spec, folder=Path(".")):
    failures, reviews, rows, patterns = [], [], [], {}
    seen_groups = set()
    for g in spec.get("groups", []):
        name = g["name"]
        if not name or name in seen_groups:
            raise ValueError("Require unique group names")
        seen_groups.add(name)
        levels = g["levels"]
        if not levels:
            raise ValueError(f"{name}: no levels")
        reference = None
        metric = g.get("neighbours", "each")
        if metric not in ("each", "first"):
            raise ValueError("neighbours must be each or first")
        if metric == "first" and any("items" not in l for l in levels) and not g.get("stable_order"):
            raise ValueError("Reference neighbours require persistent IDs or verified island order")
        for i, level in enumerate(levels):
            items = level["items"] if "items" in level else extract({**g.get("encoding", {}), **level})
            data = [norm(v) for v in items]
            ids = {x[0]: x[2] for x in data}
            if len(ids) != len(data) or not ids or len({len(v[1]) for v in data}) != 1:
                raise ValueError(f"{name}: missing or duplicate IDs, empty or mixed dimensions")
            if "count" in level and len(ids) != level["count"]:
                failures.append([name, i, "motif count", len(ids), level["count"]])
            if reference is None:
                reference = ids
                positions = {key:point for key,point,_ in data}
            else:
                drift = [key for key in sorted(ids.keys() | reference.keys()) if ids.get(key) != reference.get(key)]
                if drift:
                    failures.append([name, i, "LOD identity changed", drift])
                if "items" not in level and not g.get("stable_order"):
                    reviews.append([name, i, "Confirm island order or provide persistent IDs"])
            if metric == "first" and ids.keys()==positions.keys():
                data = [(key, positions[key], sig) for key,_,sig in data]
            edges = {}
            for key, point, (family, angle, mirror) in data:
                near = [(math.dist(point, p), j, sig) for j, p, sig in data
                        if j != key and (g.get("across_families") or sig[0] == family)]
                if not near:
                    continue
                nearest = min(near)[0]
                for d, j, (_, a, m) in near:
                    if d > nearest + 1e-8:
                        continue
                    if "radius" in g and d > number(g["radius"]):
                        continue
                    sep = abs((a-angle+180) % 360 - 180)
                    pair = tuple(sorted([key, j]))
                    edges[pair] = (sep, m == mirror)
            limit = number(g.get("min_degrees", 0))
            if not 0 <= limit <= 180:
                raise ValueError("min_degrees must be in [0,180]")
            bad = []
            for pair,(sep,same) in edges.items():
                reasons = []
                if same and sep < 1e-6:
                    reasons.append("identical turn and mirror")
                if same and g.get("opposite_mirror"):
                    reasons.append("same mirror")
                if sep < limit:
                    reasons.append("rotation separation below minimum")
                if reasons:
                    bad.append(dict(ids=pair,reasons=reasons,separation_deg=sep))
            if bad:
                (failures if g.get("enforce") else reviews).append([name, i, "repeated or insufficiently varied neighbours", bad])
            if not edges:
                reviews.append([name, i, "No comparable neighbours"])
            rows.append(dict(group=name, level=i, motifs=len(data), pairs=len(edges),
                             neighbours=metric, distinct_angles=len({sig[1] for sig in ids.values()}),
                             mirrored=sum(sig[2] for sig in ids.values()),
                             flagged=len(bad), min_degrees=min((v[0] for v in edges.values()), default=None)))
    seen_layouts = set()
    for layout in spec.get("layouts", []):
        group = layout["family"]
        if (group,layout["name"]) in seen_layouts:
            raise ValueError("Duplicate layout identifier")
        seen_layouts.add((group,layout["name"]))
        marks = []
        for mark in layout["marks"]:
            p = tuple(map(number, mark["point"]))
            if not p:
                raise ValueError("Missing local position")
            marks.append((str(mark["signature"]), p))
        if marks:
            patterns.setdefault((group, tuple(sorted(marks))), []).append(layout["name"])
        else:
            reviews.append([layout["name"], "Empty placement evidence"])
    for (group, _), names in patterns.items():
        if len(names) > 1:
            (failures if spec.get("unique_layouts") else reviews).append([group, "identical layouts", names])
    marks=[]
    for study in spec.get("strokes", []):
        sample=measure_marks(study,folder)
        marks.append(sample)
        if len(sample["detected"])>1:
            (failures if study.get("enforce") else reviews).append([study["name"], "mark repeated", sample["detected"]])
        elif not sample["detected"]:
            reviews.append([study["name"],"No positive sample. Check registration against the original."])
    if not rows and not patterns and not reviews and not marks:
        raise ValueError("No motifs or layouts")
    return dict(status="FAIL" if failures else "REVIEW" if reviews else "PASS",
                rows=rows, strokes=marks, layouts=len(spec.get("layouts", [])), failures=failures, review=reviews)


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("input", type=Path)
    p.add_argument("--out", type=Path)
    args = p.parse_args(sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else None)
    report = inspect(json.loads(args.input.read_text(encoding="utf-8-sig")),args.input.parent)
    body = json.dumps(report, indent=2, allow_nan=False)
    if args.out:
        with args.out.open("x", encoding="utf-8") as f:
            f.write(body+"\n")
    else:
        print(body)
    print("Repetition", report["status"], len(report["rows"]), "levels")
    if report["failures"]:
        raise RuntimeError("Repetition requirements failed")
