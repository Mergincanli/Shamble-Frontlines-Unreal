# Account for the whole rendering cost

Run `python scripts/check_cost.py costs.json --out cost-report.json` from the skill folder. [The checker](../scripts/check_cost.py) compares two records named `before` and `after`. Define both with the structure below. Keep shader roles stable even if the material changes. All numbers are illustrative.

~~~json
{
  "context":{"platform":"Windows","renderer":"SM6","hardware":"test GPU","resolution":[1920,1080],"camera":"A","light":"day","grade":"main","density":"row"},
  "parts":{"Shrub":[
    {"instances":2,"sections":[["stem",100],["leaf",180]]},
    {"instances":4,"sections":[["stem",30],["leaf",70]]}
  ]},
  "shaders":{
    "stem":{"name":"M_Solid","blend":"opaque","pixel":100,"vertex":60,"samplers":2,"auto_samples":2,"manual_lookups":0},
    "leaf":{"name":"M_Card","blend":"masked","pixel":200,"vertex":90,"samplers":4,"auto_samples":3,"manual_lookups":1}
  },
  "textures":{"shared sheet":5592432},
  "runtime":{"gpu_ms":6.2,"cpu_ms":5.1,"draw_calls":50,"shadow_draws":6,"resident_bytes":5242880,"overdraw":2.5}
}
~~~

1. Use one level row per visible LOD. Each section is a pair of role and triangles per instance. Count two sections separately if they share a material. Use `opaque`, `masked` or `translucent`. Instance-weighted sections indicate submitted geometry opportunities. Instancing, culling, additional passes and batching change actual draws.
2. Collect comparable compiled shader statistics on the same platform, target and permutation. Record separate pixel and vertex instruction counts, samplers and reported automatic pixel samples. Count manual shader lookup sites separately when available. They may execute conditionally. Do not sum instructions across the frame or infer time from them. The texture dictionary counts full mip bytes once per distinct resource. Runtime residency is separate.
3. For foliage test sparse, repeated and dense placements with shadows on. Use the same game view, lighting and hardware for each before/after comparison. Let streaming settle. Record actual draw and shadow counts, timing samples, memory and the measured overdraw statistic over the same region and pass. When available add `"proxy":"layers.json"` from the [Blender layer test](card_layers.md). Projected card overlap before alpha and depth is a separate risk estimate.
4. Omit unknown measurements. Missing counters or increased costs produce REVIEW. Unmatched context suppresses runtime and projection deltas. Known limits may be supplied as a top-level `"max":{"triangles":20000,"shader.leaf.pixel":280,"runtime.gpu_ms":9}` alongside before and after. A missing required counter or exceeded cap fails with a nonzero exit. No generic budget is implied. Keep both appearances and the measured trade-off visible before proposing a cheaper alternative.
