"""Verify comparable Unreal captures and sample static details during a real turn."""
import argparse
import hashlib
import json
import math
from pathlib import Path
from PIL import Image


def number(x):
    return type(x) in (int, float) and math.isfinite(x)


def vector(x, n=3):
    return isinstance(x, list) and len(x) == n and all(map(number, x))


def angle(a, b):
    return (a - b + 180) % 360 - 180


def stats(series):
    changes = sorted((abs(b - a), i + 1) for i, (a, b) in enumerate(zip(series, series[1:])))
    return dict(p95=round(changes[math.ceil(.95 * len(changes)) - 1][0], 3),
                peak=round(changes[-1][0], 3), peak_frame=changes[-1][1])


def samples(image, pose, probes):
    """Project static points in Unreal world cm onto a full perspective frame."""
    pitch, yaw, roll = map(math.radians, pose["rot"])
    c, s, a, b = math.cos(pitch), math.sin(pitch), math.cos(yaw), math.sin(yaw)
    focal = image.width * .5 / math.tan(math.radians(pose["fov"] * .5))
    cr, sr = math.cos(roll), math.sin(roll)
    values = []
    for point in probes:
        x, y, z = [v - o for v, o in zip(point, pose["cam"])]
        flat, right = a*x + b*y, -b*x + a*y
        depth, up = c*flat + s*z, c*z - s*flat
        if depth <= 0:
            raise ValueError("probe behind camera")
        u = (image.width-1)*.5 + focal*(cr*right - sr*up)/depth
        v = (image.height-1)*.5 - focal*(sr*right + cr*up)/depth
        if not (0 <= u < image.width-1 and 0 <= v < image.height-1):
            raise ValueError("probe outside image")
        i, j = int(u), int(v)
        du, dv = u-i, v-j
        lum = 0.
        for dx, wx in ((0, 1-du), (1, du)):
            for dy, wy in ((0, 1-dv), (1, dv)):
                r, g, b0 = image.getpixel((i+dx, j+dy))[:3]
                lum += wx * wy * (.2126*r + .7152*g + .0722*b0)
        values.append(lum)
    return values


def check(doc, base):
    errors, warnings, measured = [], [], {}
    size = doc["resolution"]
    if not vector(size, 2) or not all(type(v) is int and v > 1 for v in size):
        raise ValueError("resolution requires positive integer width and height")
    required = doc.get("require", ["game", "detail", "turn"])
    if not required or not set(required) <= {"game", "detail", "turn"}:
        raise ValueError("bad require list")
    tol = doc.get("tolerance", {})
    cm, deg = tol.get("cm", .1), tol.get("deg", .01)
    if not all(number(v) and v >= 0 for v in (cm, deg)):
        raise ValueError("invalid pose tolerance")
    groups = set()
    for pair in doc["pairs"]:
        name, kind = pair["name"], pair["kind"]
        if not isinstance(name, str) or not name or name in measured or kind not in ("game", "detail", "turn"):
            raise ValueError("invalid view name or kind")
        groups.add(kind)
        left, right = pair["before"], pair["after"]
        row = measured[name] = dict(kind=kind, frames=[len(left), len(right)])
        if len(left) != len(right) or (len(left) < 3 if kind == "turn" else len(left) != 1):
            errors.append(f"{name} incomplete or unequal frame count")
            continue
        probes = pair.get("probes_cm", [])
        if any(not vector(p) for p in probes) or (probes and kind != "turn"):
            raise ValueError("invalid probe")
        if "min_yaw_deg" in pair and (kind != "turn" or not number(pair["min_yaw_deg"]) or pair["min_yaw_deg"] <= 0):
            raise ValueError("invalid minimum yaw sweep")
        reference = {**doc.get("game", {}), **pair.get("game", {})}
        for field in ("height_above_feet_cm", "ground_distance_cm"):
            if field in reference and not number(reference[field]):
                raise ValueError(f"invalid game field {field}")
            if kind != "detail" and field not in reference:
                warnings.append(f"{name} missing target {field}")
        if kind == "turn" and not probes:
            warnings.append(f"{name} motion detail unmeasured, supply static probes")
        tracks = [[], []]
        yaws = [[], []]
        seen = [set(), set()]
        issues = set()
        for i, poses in enumerate(zip(left, right)):
            if poses[0]["file"] == poses[1]["file"]:
                issues.add("same file supplied on both sides")
            for key in ("lighting", "exposure", "grade", "capture"):
                vals = [p.get(key, doc.get(side + "_context", {}).get(key))
                        for side, p in zip(("before", "after"), poses)]
                if any(v is None or v == "" or str(v).lower() == "unknown" for v in vals):
                    issues.add("missing " + key)
                elif vals[0] != vals[1]:
                    errors.append(f"{name}[{i}] mismatched {key}")
                if key == "capture" and kind == "turn":
                    for value in vals:
                        if str(value).lower().startswith("highresshot"):
                            errors.append(f"{name}[{i}] HighResShot freezes motion")
                        elif str(value).lower() not in ("screenshot", "moving"):
                            issues.add("verify moving capture method")
            good = []
            for side, p in enumerate(poses):
                tag = f"{name}[{i}] {'after' if side else 'before'}"
                valid = vector(p.get("cam")) and vector(p.get("rot")) and number(p.get("fov")) and 0 < p["fov"] < 180
                good.append(valid)
                if valid:
                    yaws[side].append(p["rot"][1])
                else:
                    errors.append(tag + " invalid camera or horizontal FOV")
                if kind != "detail":
                    floor, height = pair.get("floor_cm"), doc.get("origin_height_cm")
                    if not (vector(p.get("pawn")) and number(floor) and number(height)):
                        issues.add("missing independent floor, pawn or origin height")
                    else:
                        offset = p["pawn"][2] - height - floor
                        if abs(offset) > cm:
                            errors.append(f"{tag} feet {offset:+.2f} cm from declared floor")
                        if valid:
                            offsets = dict(height_above_feet_cm=p["cam"][2] - p["pawn"][2] + height,
                                           ground_distance_cm=math.dist(p["cam"][:2], p["pawn"][:2]))
                            for key, actual in offsets.items():
                                if key in reference and abs(actual - reference[key]) > cm:
                                    errors.append(f"{tag} {key} {actual:.3f} vs {reference[key]}")
                    ref = reference
                    if valid and number(ref.get("vertical_fov")):
                        vfov = math.degrees(2*math.atan(math.tan(math.radians(p["fov"]/2))*size[1]/size[0]))
                        if abs(vfov - ref["vertical_fov"]) > deg:
                            errors.append(tag + " wrong gameplay FOV")
                    else:
                        issues.add("missing target vertical FOV")
                    if valid and kind == "game":
                        if not vector(ref.get("rot")):
                            issues.add("missing target gameplay rotation")
                        elif max(abs(angle(a, b)) for a, b in zip(ref["rot"], p["rot"])) > deg:
                            errors.append(tag + " wrong gameplay rotation")
                path = base / p["file"]
                try:
                    with Image.open(path) as im:
                        if list(im.size) != size:
                            errors.append(f"{tag} resolution {im.size} != {size}")
                            continue
                        im.load()
                        if kind == "turn":
                            if im.format != "PNG":
                                issues.add("check motion on original lossless PNGs")
                            digest = hashlib.sha256(path.read_bytes()).digest()
                            if digest in seen[side]:
                                issues.add("repeated image during turn")
                            seen[side].add(digest)
                            if valid and probes:
                                tracks[side].append(samples(im if im.mode in ("RGB", "RGBA") else im.convert("RGB"), p, probes))
                except (OSError, ValueError, Image.DecompressionBombError) as exc:
                    errors.append(f"{tag} {exc}")
            a, b = poses
            if all(good):
                if math.dist(a["cam"], b["cam"]) > cm or abs(a["fov"] - b["fov"]) > deg or any(
                        abs(angle(v, w)) > deg for v, w in zip(a["rot"], b["rot"])):
                    errors.append(f"{name}[{i}] camera mismatch")
            if all(vector(p.get("pawn")) for p in poses) and math.dist(a["pawn"], b["pawn"]) > cm:
                errors.append(f"{name}[{i}] pawn mismatch")
        if kind == "turn":
            if all(len(ys) == len(left) for ys in yaws):
                sweep = [sum(angle(b, a) for a, b in zip(ys, ys[1:])) for ys in yaws]
                row["yaw_deg"] = [round(x, 4) for x in sweep]
                if min(map(abs, sweep)) <= deg:
                    errors.append(name + " no measurable yaw sweep")
                if "min_yaw_deg" in pair and min(map(abs, sweep)) + deg < pair["min_yaw_deg"]:
                    errors.append(name + " sweep too short")
            if probes and all(len(t) == len(left) for t in tracks):
                values = [[stats(seq) for seq in zip(*tr)] for tr in tracks]
                row["probe_steps_255"] = dict(before=values[0], after=values[1])
                limit = pair.get("review_step_255")
                if not number(limit) or limit < 0:
                    issues.add("local steps measured without review threshold")
                else:
                    for side, vals in zip(("before", "after"), values):
                        ids = [i for i, val in enumerate(vals) if val["p95"] > limit]
                        if ids:
                            issues.add(f"{side} review motion at probe indices {ids} (p95 over {limit})")
        warnings.extend(f"{name} {text}" for text in sorted(issues))
    for missing in sorted(set(required) - groups):
        errors.append("missing required " + missing)
    return dict(status="FAIL" if errors else "REVIEW" if warnings else "PASS",
                errors=errors, reviews=warnings, measured=measured,
                scope="Pair comparability and sampled steps only. Inspect native playback and the approved look.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("manifest", type=Path)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    try:
        report = check(json.loads(args.manifest.read_text("utf-8-sig")), args.manifest.parent)
    except (OSError, ValueError, KeyError, TypeError, AttributeError) as exc:
        parser.error(f"invalid manifest: {exc}")
    with args.out.open("x", encoding="utf-8") as file:
        json.dump(report, file, indent=2, allow_nan=False)
    print(report["status"], len(report["errors"]), "errors,", len(report["reviews"]), "reviews")
    return {"PASS": 0, "REVIEW": 2, "FAIL": 1}[report["status"]]


if __name__ == "__main__":
    raise SystemExit(main())
