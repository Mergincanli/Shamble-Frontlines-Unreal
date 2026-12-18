"""Blender camera-space card overlap proxy. No scene changes, rendering or opacity test."""
import argparse
import json
import math
from pathlib import Path
import sys

import bpy
import numpy as np


def clip(poly, axis, sign):
    """Clip a convex polygon against w + sign * coordinate >= 0 before dividing."""
    out = []
    prev = poly[-1]
    a = prev[3] + sign*prev[axis]
    for cur in poly:
        b = cur[3] + sign*cur[axis]
        if (a < 0) != (b < 0):
            out.append((a*cur-b*prev)/(a-b))
        if b >= 0:
            out.append(cur)
        prev, a = cur, b
    return out


def raster(layers, a, b, c):
    # Quantize to 1/256 px so reversed shared edges test identically.
    area = (b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0])
    if not area:
        return 0
    if area < 0:
        b, c = c, b
    h, w = layers.shape
    x0, y0 = np.maximum(0, np.minimum(np.minimum(a,b),c)//256)
    x1, y1 = np.minimum((w,h), np.maximum(np.maximum(a,b),c)//256+1)
    y,x = np.ogrid[y0:y1,x0:x1]
    x,y = x*256+128, y*256+128
    hits = np.ones((y1-y0,x1-x0), dtype=bool)
    for p,q in ((a,b),(b,c),(c,a)):
        dx,dy = q-p
        edge = dx*(y-p[1])-dy*(x-p[0])
        hits &= edge >= 0 if dy < 0 or (dy == 0 and dx > 0) else edge > 0
    layers[y0:y1,x0:x1] += hits
    return int(np.count_nonzero(hits))


def accumulate(layers, triangles):
    """Each triangle has three homogeneous clip coordinates. Count both windings."""
    h,w = layers.shape
    counts = dict(triangles=len(triangles), outside_near=0, outside_far=0,
                  outside_frame=0, near_clipped=0, clipped=0, no_pixel=0, layer_pixels=0)
    if not np.isfinite(triangles).all():
        raise ValueError("Nonfinite clip coordinates")
    planes = ((2,1),(2,-1),(0,1),(0,-1),(1,1),(1,-1))
    for tri in triangles:
        poly = tri
        changed = False
        for axis,sign in planes:
            if any(v[3]+sign*v[axis] < 0 for v in poly):
                poly = clip(poly, axis, sign)
                changed = True
                if not poly:
                    key = ("outside_near" if sign == 1 else "outside_far") if axis==2 else "outside_frame"
                    counts[key] += 1
                    break
                if axis == 2 and sign == 1:
                    counts["near_clipped"] += 1
        if not len(poly):
            continue
        counts["clipped"] += int(changed)
        p = np.asarray(poly)
        xy = np.rint((p[:,:2]/p[:,3:4]+1)*(w*128,h*128)).astype(np.int64)
        pixels = sum(raster(layers,xy[0],xy[i-1],xy[i]) for i in range(2,len(xy)))
        counts["layer_pixels"] += pixels
        counts["no_pixel"] += int(pixels == 0)
    return counts


def measure(materials, names=(), camera=None):
    scene = bpy.context.scene
    graph = bpy.context.evaluated_depsgraph_get()
    r = scene.render
    if r.use_border or r.resolution_percentage != 100:
        raise ValueError("Use the full uncropped render resolution at 100%")
    cam = scene.objects[camera] if camera else scene.camera
    if not cam or cam.type != "CAMERA" or cam.data.type not in {"PERSP","ORTHO"}:
        raise ValueError("Choose a perspective or orthographic camera")
    cam = cam.evaluated_get(graph)
    w,h = r.resolution_x,r.resolution_y
    projection = cam.calc_matrix_camera(graph, x=w, y=h, scale_x=r.pixel_aspect_x,
                                        scale_y=r.pixel_aspect_y)
    pv = np.asarray(projection) @ np.asarray(cam.matrix_world.normalized().inverted())
    if not materials or len(set(names)) != len(names):
        raise ValueError("Declare materials and avoid duplicate object names")
    layers = np.zeros((h,w),dtype=np.uint32)
    rows = {}
    found = set()
    candidates = [scene.objects[n] for n in names] if names else scene.objects
    for ob in candidates:
        if ob.type != "MESH" or ob.hide_render or not ob.visible_get():
            if names:
                raise ValueError(f"{ob.name} is hidden or not a mesh")
            continue
        target = ob.evaluated_get(graph)
        slots = {i:s.material.name for i,s in enumerate(target.material_slots)
                 if s.material and s.material.name in materials}
        if not slots and not names:
            continue
        if any(m.show_viewport != m.show_render for m in ob.modifiers):
            raise ValueError(f"{ob.name} has different render and viewport modifiers")
        mesh = target.to_mesh()
        try:
            mesh.calc_loop_triangles()
            indices = []
            for tri in mesh.loop_triangles:
                if tri.material_index in slots:
                    indices.append(tuple(tri.vertices))
                    found.add(slots[tri.material_index])
            if not indices:
                if names:
                    raise ValueError(f"{ob.name} has no selected faces")
                continue
            coords = np.ones((len(mesh.vertices),4))
            coords[:,:3] = [tuple(v.co) for v in mesh.vertices]
            clip_xyz = coords @ (pv @ np.asarray(target.matrix_world)).T
            rows[ob.name] = accumulate(layers,clip_xyz[indices])
        finally:
            target.to_mesh_clear()
    if set(materials)-found:
        raise ValueError(f"No visible mesh faces for {sorted(set(materials)-found)}")
    total = int(layers.sum())
    covered = int(np.count_nonzero(layers))
    return dict(metric="two-sided geometric overlap before opacity and depth (proxy)",
                file=bpy.data.filepath, blender=bpy.app.version_string, frame=scene.frame_current,
                camera=cam.name, view_projection=pv.tolist(), resolution=[w,h],
                materials=sorted(found), objects=rows, layer_pixels=total, covered_pixels=covered,
                frame_fraction=covered/(w*h), mean_layers=total/covered if covered else None,
                max_layers=int(layers.max()) if covered else None)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--camera")
    p.add_argument("--object",action="append",default=[])
    p.add_argument("--material",action="append",required=True)
    p.add_argument("--max-mean",type=float)
    p.add_argument("--max-layers",type=int)
    p.add_argument("--out",type=Path)
    args = p.parse_args(sys.argv[sys.argv.index("--")+1:])
    data = measure(args.material,args.object,args.camera)
    failures = []
    if not data["covered_pixels"]:
        failures.append("No covered pixels. Check camera, object positions, clipping and scale.")
    for key,limit in (("mean_layers",args.max_mean),("max_layers",args.max_layers)):
        if limit is None:
            continue
        if not math.isfinite(limit) or limit < 1:
            p.error(f"Invalid {key} limit")
        if data[key] is not None and data[key] > limit:
            failures.append(f"{key} exceeds {limit}")
    data["failures"] = failures
    report = json.dumps(data,indent=2,allow_nan=False)
    if args.out:
        with args.out.open("x",encoding="utf-8") as f:
            f.write(report+"\n")
    else:
        print(report)
    if failures:
        raise RuntimeError("; ".join(failures))


if __name__ == "__main__":
    main()
