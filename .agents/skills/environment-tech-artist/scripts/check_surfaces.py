"""Read-only Blender check for atlas assignments, course alignment and contact UVs."""
import argparse
import json
from pathlib import Path
import sys

import bpy
import numpy as np


def numbers(values, shape):
    a = np.asarray(values, dtype=float)
    if a.shape != shape or not np.isfinite(a).all():
        raise ValueError(f"Expected finite dimensions {shape}, got {values}")
    return a


def tolerance(value):
    v = float(value)
    if not np.isfinite(v) or v < 0:
        raise ValueError("Tolerances must be finite and nonnegative")
    return v


def unit(axis):
    a = numbers(axis, (3,))
    if np.linalg.norm(a) < 1e-10:
        raise ValueError("Zero reference axis")
    return a / np.linalg.norm(a)


def geometry(obj, uv_name, size):
    """Return world cm, top-left atlas pixels and evaluated polygon indices."""
    scene = bpy.context.scene
    depsgraph = bpy.context.evaluated_depsgraph_get()
    if obj.name not in bpy.context.view_layer.objects or not obj.visible_get():
        raise ValueError(f"Expose {obj.name} in a disposable audit scene")
    evaluated = obj.evaluated_get(depsgraph)
    mesh = evaluated.to_mesh(preserve_all_data_layers=True, depsgraph=depsgraph)
    try:
        layer = mesh.uv_layers[uv_name]
        mesh.calc_loop_triangles()
        tris = mesh.loop_triangles
        if not len(tris):
            raise ValueError("No triangles")
        matrix = np.array(evaluated.matrix_world)
        vertices = np.array([v.co[:] for v in mesh.vertices])
        world = (vertices @ matrix[:3, :3].T + matrix[:3, 3]) * (100 * scene.unit_settings.scale_length)
        uv = np.array([v.uv[:] for v in layer.data])
        uv[:, 1] = 1 - uv[:, 1]
        xyz = world[[t.vertices[:] for t in tris]]
        pixels = uv[[t.loops[:] for t in tris]] * size
        if not (np.isfinite(xyz).all() and np.isfinite(pixels).all()):
            raise ValueError("Nonfinite geometry or UVs")
        return (xyz, pixels, np.array([t.polygon_index for t in tris]),
                np.array([t.material_index for t in tris]),
                [slot.name if slot else None for slot in mesh.materials])
    finally:
        evaluated.to_mesh_clear()


def select(zone, data):
    xyz, pixels, faces, slots, materials = data
    keep = np.ones(len(faces), dtype=bool)
    if "box_cm" in zone:
        lo, hi = numbers(zone["box_cm"], (2, 3))
        keep &= ((xyz >= lo) & (xyz <= hi)).all(axis=(1, 2))
    if "normal" in zone:
        n = np.cross(xyz[:, 1] - xyz[:, 0], xyz[:, 2] - xyz[:, 0])
        length = np.linalg.norm(n, axis=1)
        direction = unit(zone["normal"])
        keep &= (length > 0) & (n @ direction >= 0.9999 * length)
        if "plane_cm" in zone:
            lo, hi = numbers(zone["plane_cm"], (2,))
            projection = xyz @ direction
            keep &= (projection.min(1) >= lo) & (projection.max(1) <= hi)
    elif "plane_cm" in zone:
        raise ValueError("plane_cm requires a normal")
    if "intersect_z_cm" in zone:
        lo, hi = numbers(zone["intersect_z_cm"], (2,))
        if lo > hi:
            raise ValueError("Invalid height interval")
        keep &= (xyz[:, :, 2].min(1) <= hi) & (xyz[:, :, 2].max(1) >= lo)
    if "faces" in zone:
        wanted = set(zone["faces"])
        keep &= np.isin(faces, list(wanted))
        if set(faces[keep]) != wanted:
            raise ValueError("Requested polygon absent from geometric selection")
    if not keep.any():
        raise ValueError("Empty geometric selection")
    if "triangles" in zone and int(keep.sum()) != zone["triangles"]:
        raise ValueError(f"Expected {zone['triangles']} triangles, found {keep.sum()}")
    if "material" in zone:
        used = {materials[i] for i in slots[keep]}
        if used != {zone["material"]}:
            raise ValueError(f"Expected {zone['material']}, found {used}")
    return xyz[keep], pixels[keep], faces[keep]


def contains(pixels, tile):
    x, y, w, h = tile
    return ((pixels >= (x, y)) & (pixels < (x+w, y+h))).all(axis=(1, 2))


def check_zone(row, zone, data, tiles):
    xyz, pixels, faces = data
    row["triangles"] = len(faces)
    if "tile" not in zone:
        if "course" in zone:
            raise ValueError("Course check requires a tile")
        return
    tile = tiles[zone["tile"]]
    row["expected_tile"] = zone["tile"]
    inside = contains(pixels, tile)
    if not inside.all():
        bad = pixels[~inside]
        covered = {name: contains(bad, rect) for name, rect in tiles.items()}
        row["other_tiles"] = {name: int(mask.sum()) for name, mask in covered.items() if mask.any()}
        row["unclassified_or_crossing"] = int((~np.any(list(covered.values()), axis=0)).sum())
        row["wrong_tile_faces"] = sorted(set(faces[~inside].tolist()))
        row["errors"].append("UVs outside expected tile")
    if "course" in zone and inside.any():
        # A linear height ramp can be verified over the entire triangle at its vertices.
        c = zone["course"]
        origin, span = numbers([c.get("origin_cm", 0), c["span_cm"]], (2,))
        if tile[3] <= 1 or span == 0:
            raise ValueError("Invalid course extent")
        expected = xyz[inside] @ unit(c.get("axis", [0, 0, 1]))
        measured = origin + (1 - (pixels[inside, :, 1] - tile[1] - 0.5) / (tile[3]-1)) * span
        delta = np.max(abs(expected-measured), axis=1)
        row["course_checked_triangles"] = int(inside.sum())
        row["max_course_error_cm"] = float(delta.max())
        off = delta > tolerance(c["tolerance_cm"])
        if off.any():
            row["misaligned_faces"] = sorted(set(faces[inside][off].tolist()))
            row["errors"].append("Height or direction disagrees with texture course")


def sample(data, point):
    """Closest point on the triangles, preserving split UVs at coincident edges."""
    xyz, pixels, faces = data
    a, b, c = xyz.transpose(1, 0, 2)
    cross = np.cross(b-a, c-a)
    area2 = (cross**2).sum(axis=1)
    if (area2 <= 1e-20).any():
        raise ValueError("Degenerate seam triangle")
    # Projections inside a triangle, plus closest points on all boundary segments.
    weights = np.stack([(np.cross(x-point, y-point)*cross).sum(1)/area2
                        for x, y in ((b, c), (c, a), (a, b))], axis=1)
    choices = [weights]
    basis = np.eye(3)
    for i, j in ((0, 1), (1, 2), (2, 0)):
        v = xyz[:, j] - xyz[:, i]
        t = np.clip(((point-xyz[:, i])*v).sum(1)/(v*v).sum(1), 0, 1)[:, None]
        choices.append(basis[i]*(1-t) + basis[j]*t)
    points = np.einsum("sni,nij->snj", np.array(choices), xyz)
    dist = np.linalg.norm(points-point, axis=2)
    dist[0, (weights < 0).any(1)] = np.inf
    idx = np.argmin(dist, axis=0)
    pairs = (idx, np.arange(len(faces)))
    mask = dist[pairs] <= dist.min() + 1e-5
    uv = np.einsum("ni,nij->nj", np.array(choices)[pairs][mask], pixels[mask])
    return float(dist.min()), points[pairs][mask], uv, faces[mask].tolist()


def check_seam(row, seam, selected, defs):
    first, second = seam["zones"]
    a, b = selected[first], selected[second]
    if defs[first]["object"] == defs[second]["object"] and np.intersect1d(a[2], b[2]).size:
        raise ValueError("Choose disjoint faces on opposite sides")
    ends = numbers(seam["line_cm"], (2, 3))
    n = seam.get("samples", 3)
    if np.linalg.norm(ends[1]-ends[0]) < 1e-7 or not isinstance(n, int) or n < 3:
        raise ValueError("Need a nonzero contact and at least three samples")
    cm, px = tolerance(seam["tolerance_cm"]), tolerance(seam["tolerance_px"])
    period = numbers(seam.get("period_px", [0, 0]), (2,))
    if (period < 0).any():
        raise ValueError("Negative period")
    row["zones"] = [first, second]
    row["samples"] = []
    for p in np.linspace(*ends, n):
        da, pa, ua, fa = sample(a, p)
        db, pb, ub, fb = sample(b, p)
        gap = float(np.linalg.norm(pa[:, None]-pb, axis=2).max())
        diff = ua[:, None] - ub
        for i in np.flatnonzero(period):
            diff[..., i] -= np.rint(diff[..., i]/period[i])*period[i]
        mismatch = float(np.linalg.norm(diff, axis=2).max())
        row["samples"].append(dict(point_cm=p.tolist(), faces=[fa, fb],
                                   miss_cm=max(da, db), gap_cm=gap, delta_px=mismatch))
    if any(max(s["miss_cm"], s["gap_cm"]) > cm for s in row["samples"]):
        row["errors"].append("Sample misses contact or surfaces physically separate")
    if any(s["delta_px"] > px for s in row["samples"]):
        row["errors"].append("UV jump across contact")


def audit(spec):
    """Check all declared zones and seams of the active Blender view layer."""
    size = numbers(spec["atlas_px"], (2,))
    tiles = {k: numbers(v, (4,)) for k, v in spec["tiles"].items()}
    if np.any(size <= 0) or not tiles or not spec["zones"]:
        raise ValueError("Need a positive atlas size, tiles and checking zones")
    for rect in tiles.values():
        if np.any(rect[:2] < 0) or np.any(rect[2:] <= 0) or np.any(rect[:2]+rect[2:] > size):
            raise ValueError(f"Invalid atlas tile {rect}")
    rows, selected, defs, cache = [], {}, {}, {}
    seam_ids = {name for seam in spec.get("seams", []) for name in seam["zones"]}
    for kind in ("zones", "seams"):
        for item in spec.get(kind, []):
            key = item["id"]
            if not key or any(r["id"] == key for r in rows):
                raise ValueError(f"Empty or duplicate ID {key}")
            row = dict(id=key, kind=kind, errors=[])
            rows.append(row)
            try:
                if kind == "zones":
                    defs[key] = item
                    address = item["object"], item.get("uv", 0)
                    row["object"], row["uv"] = address
                    if "tile" not in item and key not in seam_ids:
                        raise ValueError("Supply tile or include this zone in a seam")
                    if address not in cache:
                        obj = bpy.context.scene.objects[address[0]]
                        cache[address] = geometry(obj, address[1], size)
                    selected[key] = select(item, cache[address])
                    check_zone(row, item, selected[key], tiles)
                else:
                    check_seam(row, item, selected, defs)
            except (ValueError, KeyError, TypeError, IndexError, RuntimeError) as error:
                row["errors"].append(f"{type(error).__name__}: {error}")
            row["status"] = "FAIL" if row["errors"] else "PASS"
    return dict(blender=bpy.app.version_string, scene=bpy.context.scene.name,
                status="FAIL" if any(r["errors"] for r in rows) else "PASS", checks=rows)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("inventory", type=Path)
    parser.add_argument("--out", type=Path)
    args = parser.parse_args(sys.argv[sys.argv.index("--")+1:])
    report = audit(json.loads(args.inventory.read_text(encoding="utf-8-sig")))
    body = json.dumps(report, indent=2, allow_nan=False)
    if args.out:
        with args.out.open("x", encoding="utf-8") as file:
            print(body, file=file)
    else:
        print(body)
    if report["status"] == "FAIL":
        raise RuntimeError("Surface continuity failed, inspect report rows")


if __name__ == "__main__":
    main()
