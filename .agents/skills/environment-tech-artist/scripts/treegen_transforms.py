#!/usr/bin/env python3
"""Audit TreeGen Studio v1 leaf transforms and export one level of candidate anchors.

Python 3.8+. Blender unit blade: base at origin, width +X, tip +Z, face -Y.
Scale by (width, length, length) before rotation. No world transform is applied.
"""

import argparse
from collections import Counter
import json
import math
from pathlib import Path


TOLERANCE_M = 1e-5


def require(condition, message):
    if not condition:
        raise ValueError(message)


def finite(x):
    return type(x) in (float, int) and math.isfinite(x)


def convert(row, where):
    require(isinstance(row, dict), f"{where}: expected a leaf record")
    key, kind = row.get("id"), row.get("kind")
    require(type(key) is int and key >= 0, f"{where}: invalid id")
    require(kind in ("leaf", "shoot", "organ"), f"{where}: unknown kind")
    for field, n in (("position", 3), ("quaternion", 4), ("size", 2)):
        v = row.get(field)
        require(isinstance(v, list) and len(v) == n and all(map(finite, v)),
                f"{where}: {field} must have {n} finite numbers")
    require(min(row["size"]) > 0, f"{where}: width and length must be positive")
    px, py, pz = row["position"]
    x, y, z, w = row["quaternion"]
    norm = math.hypot(x, y, z, w)
    require(abs(norm - 1) <= 1e-4, f"{where}: expected a unit quaternion")
    # C = +90 degrees about X. Convert both blade and tree bases (C R C^-1).
    return {"id": key, "kind": kind, "position": [px, -pz, py],
            "quaternion": [c / norm for c in (w, x, -z, y)], "size": row["size"]}


def read_levels(data):
    expected = {"version": 1, "space": "tree-local", "units": "metres",
                "quaternionOrder": "xyzw", "sizeOrder": ["width", "length"]}
    require(isinstance(data, dict), "expected a Studio leaf transforms object")
    for name, value in expected.items():
        require(type(data.get(name)) is type(value) and data[name] == value,
                f"expected {name} = {value!r}")
    require(isinstance(data.get("species"), str) and data["species"].strip(), "invalid species")
    require(type(data.get("seed")) is int, "expected integer seed")
    require(data.get("profile") in ("full", "game", "mobile"), "unknown profile")
    require(isinstance(data.get("levels"), list) and data["levels"], "missing mesh levels")
    levels = {}
    for i, level in enumerate(data["levels"]):
        require(isinstance(level, dict), f"levels[{i}]: expected an object")
        n, factor, leaves = level.get("level"), level.get("factor"), level.get("leaves")
        require(type(n) is int and n >= 0 and n not in levels,
                f"levels[{i}]: invalid or duplicate level")
        require(finite(factor) and 0 < factor <= 1, f"LOD{n}: invalid factor")
        require(isinstance(leaves, list), f"LOD{n}: missing leaves array")
        records = {}
        for j, leaf in enumerate(leaves):
            anchor = convert(leaf, f"LOD{n} leaves[{j}]")
            key = anchor["id"]
            require(key not in records, f"LOD{n}: duplicate id {key}")
            records[key] = anchor
        levels[n] = (factor, records)
    return levels


def describe(n, factor, records, source):
    positions = [r["position"] for r in records.values()]
    bounds = {"min": list(map(min, zip(*positions))),
              "max": list(map(max, zip(*positions)))} if positions else None
    drift = []
    resized = 0
    for k, row in records.items():
        if k in source:
            drift.append(math.dist(row["position"], source[k]["position"]))
            if any(abs(a - b) > TOLERANCE_M for a, b in zip(row["size"], source[k]["size"])):
                resized += 1
    return {"level": n, "factor": factor, "records": len(records),
            "kinds": Counter(r["kind"] for r in records.values()),
            "anchor_bounds_m": bounds, "matched_ids": len(drift),
            "moved_ids": sum(d > TOLERANCE_M for d in drift),
            "resized_ids": resized,
            "max_drift_m": max(drift, default=None),
            "mean_drift_m": math.fsum(drift) / len(drift) if drift else None}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path, help="Studio *-leaves.json")
    parser.add_argument("--out", type=Path, required=True, help="new directory")
    parser.add_argument("--level", type=int, default=0, help="source level number (default 0)")
    args = parser.parse_args()
    try:
        with args.input.open(encoding="utf-8-sig") as file:
            data = json.load(file)
        levels = read_levels(data)
        require(args.level in levels, f"no LOD{args.level}, available levels {sorted(levels)}")
        source = levels[args.level][1]
        filename = f"candidate_anchors_lod{args.level}.json"
        common = {k: data[k] for k in ("species", "seed", "profile", "space", "units", "sizeOrder")}
        common.update(up="+Z", quaternionOrder="wxyz", source_level=args.level)
        anchors = dict(common, blade_axes={"width": "+X", "tip": "+Z", "face": "-Y"},
                       anchors=list(source.values()))
        summary = dict(common, file=filename, drift_tolerance_m=TOLERANCE_M,
                       total_records=sum(len(rows) for _, rows in levels.values()),
                       levels=[describe(n, *levels[n], source) for n in sorted(levels)])
        report = json.dumps(summary, indent=2, allow_nan=False)
        args.out.mkdir(parents=True, exist_ok=False)
        with (args.out / filename).open("x", encoding="utf-8", newline="\n") as file:
            json.dump(anchors, file, separators=(",", ":"), allow_nan=False)
            file.write("\n")
        with (args.out / "summary.json").open("x", encoding="utf-8", newline="\n") as file:
            file.write(report + "\n")
    except (OSError, ValueError, OverflowError) as error:
        parser.error(str(error))
    print(f"{summary['total_records']} records, {len(source)} candidates in {filename}. See summary.json.")


if __name__ == "__main__":
    main()
