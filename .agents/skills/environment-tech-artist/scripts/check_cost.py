"""Compare two cost records at a declared density. Standard Python, no engine dependencies."""
import argparse
import json
import math
from pathlib import Path


def quantity(x, integer=False):
    if (type(x) not in (int, float) or not math.isfinite(x) or x < 0
            or (integer and type(x) is not int)):
        raise ValueError(f"Bad quantity {x!r}")
    return x


def measure(scene, folder):
    metrics = {}
    missing = []
    def add(key, val):
        metrics[key] = metrics.get(key, 0) + val
    blends = ("opaque", "masked", "translucent")
    for mode in blends:
        metrics[mode+"_triangles"] = 0
    used = set()
    for part, levels in scene["parts"].items():
        if not levels:
            raise ValueError(f"{part} has no levels")
        for lod, level in enumerate(levels):
            instances = quantity(level["instances"], True)
            if not level["sections"]:
                raise ValueError(f"{part} LOD{lod} has no sections")
            add("visible_instances", instances)
            for role, count in level["sections"]:
                shader = scene["shaders"][role]
                mode = shader["blend"]
                if mode not in blends:
                    raise ValueError(f"Missing blend classification for {role}")
                triangles = quantity(count, True)*instances
                if triangles:
                    used.add(role)
                    add("triangles", triangles)
                    add(mode+"_triangles", triangles)
                    add("section_instances", instances)
    if not used:
        raise ValueError("No visible sections")
    for role in sorted(used):
        shader = scene["shaders"][role]
        for stat in ("pixel", "vertex", "samplers", "auto_samples", "manual_lookups"):
            key = "shader."+role+"."+stat
            if shader.get(stat) is None:
                missing.append(key)
            else:
                metrics[key] = quantity(shader[stat], True)
    if "textures" in scene:
        metrics["full_mip_bytes"] = sum(quantity(n, True) for n in scene["textures"].values())
    else:
        missing.append("full_mip_bytes")
    if scene.get("proxy"):
        layers = json.loads((folder/scene["proxy"]).read_text(encoding="utf-8-sig"))
        if layers.get("status")=="FAIL" or layers.get("failures") or not layers["covered_pixels"]:
            raise ValueError("Invalid card overlap report")
        for k in ("mean_layers","max_layers","covered_pixels"):
            metrics["proxy."+k] = quantity(layers[k])
        if layers.get("status") == "REVIEW":
            missing.append("inspect proxy warnings")
    stats = ["draw_calls", "shadow_draws", "gpu_ms", "cpu_ms", "resident_bytes"]
    if metrics["masked_triangles"] or metrics["translucent_triangles"]:
        stats.append("overdraw")
    for stat in stats:
        v = scene.get("runtime", {}).get(stat)
        if v is None:
            missing.append("runtime."+stat)
        else:
            metrics["runtime."+stat] = quantity(v)
    return dict(metrics=metrics, unmeasured=missing,
                shaders={r:scene["shaders"][r]["name"] for r in sorted(used)})


def compare(data, folder):
    review, failures = [], []
    old, new = data["before"], data["after"]
    a, b = measure(old, folder), measure(new, folder)
    contexts = [x.get("context", {}) for x in (old,new)]
    comparable = True
    for key in ("platform", "renderer", "hardware", "resolution", "camera", "light", "grade", "density"):
        first, second = [c.get(key) for c in contexts]
        if not first or not second or first != second:
            review.append(f"Unmatched or unknown context: {key}")
            comparable = False
    if old["parts"].keys() != new["parts"].keys():
        review.append("Scope changed. Review visible family members.")
    if bool(old.get("proxy")) != bool(new.get("proxy")):
        review.append("Only one projected overlap report")
    elif old.get("proxy"):
        aa, bb = [json.loads((folder/s["proxy"]).read_text(encoding="utf-8-sig")) for s in (old,new)]
        if any(aa.get(k) is None or aa.get(k) != bb.get(k)
               for k in ("resolution", "view_projection", "metric")):
            comparable = False
            review.append("Card proxy views or metrics differ")
    for role in sorted(old["shaders"].keys() & new["shaders"].keys()):
        if old["shaders"][role]["blend"] != new["shaders"][role]["blend"]:
            review.append(f"{role} blend mode changed")
    if a["unmeasured"] or b["unmeasured"]:
        review.append("Inspect unmeasured counters before making performance claims")
    if a["shaders"].keys() != b["shaders"].keys():
        review.append("Active shader roles changed")
    am, bm = a["metrics"], b["metrics"]
    delta = {}
    for key in sorted(am.keys() & bm.keys()):
        if key.startswith(("runtime.","proxy.")) and not comparable:
            continue
        change = bm[key]-am[key]
        delta[key] = change
        if change > 0:
            review.append(f"{key} increased by {change:g}")
    for key, cap in data.get("max", {}).items():
        if key not in bm:
            failures.append(f"No measurement for limit {key}")
        elif bm[key] > quantity(cap):
            failures.append(f"{key}: {bm[key]} exceeds {cap}")
    return dict(status="FAIL" if failures else "REVIEW" if review else "PASS",
                before=a,after=b,context=contexts,delta=delta,review=review,failures=failures)


if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("input",type=Path)
    p.add_argument("--out",type=Path,required=True)
    args=p.parse_args()
    result=compare(json.loads(args.input.read_text(encoding="utf-8-sig")),args.input.parent)
    body=json.dumps(result,indent=2,allow_nan=False)
    with args.out.open("x", encoding="utf-8") as file:
        file.write(body+"\n")
    print("Cost",result["status"],*result["review"],*result["failures"],sep="\n")
    if result["failures"]:
        raise SystemExit(1)
