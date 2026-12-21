"""Compare foliage card normals with a smooth canopy guide. Read-only, Blender 4.1 or later."""
import argparse
import json
import math
from pathlib import Path
import sys

import bpy
from mathutils.bvhtree import BVHTree
import numpy as np

SAME_DEG = 1.0  # A corner this close to its own geometry still has the card's own normal.
OFF_DEG = 3.0   # Closer to the guide than this, a corner counts as transferred either way.


def unit(v):
    size = np.linalg.norm(v, axis=-1, keepdims=True)
    return np.divide(v, size, out=np.zeros_like(v), where=size > 1e-20)


def angle(a, b):
    # atan2 stays accurate where arccos loses small angles.
    return np.degrees(np.arctan2(np.linalg.norm(np.cross(a, b), axis=1), (a*b).sum(axis=1)))


def own_normals(points, tris, face):
    """Face normals per triangle and angle-weighted vertex normals, ignoring stored normals."""
    p = points[tris]
    flat = np.zeros((face.max()+1, 3))
    np.add.at(flat, face, np.cross(p[:, 1]-p[:, 0], p[:, 2]-p[:, 0]))
    flat = unit(flat)[face]
    smooth = np.zeros_like(points)
    for i in range(3):
        a = unit(p[:, (i+1) % 3]-p[:, i])
        b = unit(p[:, (i+2) % 3]-p[:, i])
        np.add.at(smooth, tris[:, i], flat*np.radians(angle(a, b))[:, None])
    return flat, unit(smooth)


def read(ob, graph, materials=None):
    """World-space points, triangles, stored normals and normals rebuilt from geometry."""
    hidden = ob.hide_render and materials is not None  # A guide may stay out of renders.
    if ob.type != "MESH" or hidden or not ob.visible_get():
        raise ValueError(f"{ob.name} is hidden or not a mesh")
    if any(m.show_viewport != m.show_render for m in ob.modifiers):
        raise ValueError(f"{ob.name} has different render and viewport modifiers")
    target = ob.evaluated_get(graph)
    matrix = np.asarray(target.matrix_world)[:3]
    if np.linalg.det(matrix[:, :3]) <= 0:
        raise ValueError(f"{ob.name} has a mirrored or zero scale. Apply it in a copy first")
    slots = {i for i, s in enumerate(target.material_slots)
             if s.material and s.material.name in (materials or ())}
    mesh = target.to_mesh()
    try:
        mesh.calc_loop_triangles()
        rows = [t for t in mesh.loop_triangles if materials is None or t.material_index in slots]
        if not rows:
            raise ValueError(f"{ob.name} has no faces to measure")
        points = np.array([tuple(v.co) for v in mesh.vertices])
        stored = np.array([tuple(n.vector) for n in mesh.corner_normals])
        tris = np.array([tuple(t.vertices) for t in rows])
        loops = np.array([tuple(t.loops) for t in rows])
        face = np.array([t.polygon_index for t in rows])
    finally:
        target.to_mesh_clear()
    if not (np.isfinite(points).all() and np.isfinite(stored).all()):
        raise ValueError(f"{ob.name} has nonfinite positions or normals")
    flat, smooth = own_normals(points, tris, face)
    turn = np.linalg.inv(matrix[:, :3])  # Normals follow the inverse transpose.
    return (points @ matrix[:, :3].T + matrix[:, 3], tris, loops,
            unit(stored @ turn), unit(flat @ turn), unit(smooth @ turn))


def guide_surface(ob, graph):
    points, tris, loops, stored, _, smooth = read(ob, graph)
    p = points[tris]
    if np.einsum("ij,ij->", p[:, 0], np.cross(p[:, 1], p[:, 2])) <= 0:
        raise ValueError(f"{ob.name} faces inward. Recalculate its normals outside")
    # A flat-shaded guide would transfer facets and then agree with them.
    facet = float(angle(stored[loops].reshape(-1, 3), smooth[tris].reshape(-1, 3)).max())
    if facet > SAME_DEG:
        raise ValueError(f"{ob.name} is not smooth shaded (corners up to {facet:.1f} degrees off)")
    tree = BVHTree.FromPolygons(points.tolist(), tris.tolist(), all_triangles=True)

    def sample(point):
        spot, _, i, _ = tree.find_nearest(point.tolist())
        a, b, c = points[tris[i]]
        whole = np.cross(b-a, c-a)
        size = whole @ whole
        spot = np.array(spot)
        weights = np.array([np.cross(c-b, spot-b) @ whole, np.cross(a-c, spot-c) @ whole,
                            np.cross(b-a, spot-a) @ whole])/size
        return unit(weights @ smooth[tris[i]])

    return sample


def measure(names, materials, guide):
    scene = bpy.context.scene
    graph = bpy.context.evaluated_depsgraph_get()
    if len(set(names)) != len(names) or guide in names:
        raise ValueError("List each card object once and keep the guide separate")
    sample = guide_surface(scene.objects[guide], graph)
    rows = {}
    for name in names:
        points, tris, loops, stored, flat, smooth = read(scene.objects[name], graph, materials)
        # One row per real face corner. Triangulating a quad repeats two of them.
        corner, first = np.unique(loops, return_index=True)
        vertex = tris.reshape(-1)[first]
        have = stored[corner]
        target = {v: sample(points[v]) for v in np.unique(vertex)}
        off = angle(have, np.array([target[v] for v in vertex]))
        own = np.minimum(angle(have, np.repeat(flat, 3, axis=0)[first]), angle(have, smooth[vertex]))
        raw = (own <= SAME_DEG) & (off > OFF_DEG)
        worst = vertex[int(off.argmax())]
        rows[name] = dict(card_triangles=len(tris), corners=len(corner),
                          median_deg=round(float(np.median(off)), 3),
                          p95_deg=round(float(np.percentile(off, 95)), 3),
                          max_deg=round(float(off.max()), 3), raw_share=round(float(raw.mean()), 5),
                          inward_corners=int((off > 90).sum()), worst_vertex=int(worst),
                          worst_at=[round(float(x), 4) for x in points[worst]])
    return dict(metric="angle between saved card normals and the nearest smooth guide normal",
                file=bpy.data.filepath, blender=bpy.app.version_string, frame=scene.frame_current,
                guide=guide, materials=sorted(materials), objects=rows)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--guide", required=True)
    p.add_argument("--object", action="append", required=True)
    p.add_argument("--material", action="append", required=True)
    p.add_argument("--max-deg", type=float, default=10)
    p.add_argument("--max-raw", type=float, default=.01)
    p.add_argument("--out", type=Path)
    args = p.parse_args(sys.argv[sys.argv.index("--")+1:])
    if not (math.isfinite(args.max_deg) and 0 < args.max_deg < 90 and 0 <= args.max_raw < 1):
        p.error("Use --max-deg between 0 and 90 and --max-raw from 0 up to 1")
    data = measure(args.object, set(args.material), args.guide)
    failures = []
    for name, row in data["objects"].items():
        if row["raw_share"] > args.max_raw:
            failures.append(f"{name}: {row['raw_share']:.1%} of corners keep the card's own normal")
        if row["p95_deg"] > args.max_deg:
            failures.append(f"{name}: p95 is {row['p95_deg']} degrees off the guide")
        if row["inward_corners"]:
            failures.append(f"{name}: {row['inward_corners']} corners point into the canopy")
    data.update(limits=dict(p95_deg=args.max_deg, raw_share=args.max_raw), failures=failures)
    report = json.dumps(data, indent=2, allow_nan=False)
    if args.out:
        with args.out.open("x", encoding="utf-8") as f:
            f.write(report+"\n")
    else:
        print(report)
    if failures:
        raise RuntimeError("; ".join(failures))


if __name__ == "__main__":
    main()
