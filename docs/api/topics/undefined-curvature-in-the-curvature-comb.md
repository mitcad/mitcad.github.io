# Undefined curvature in the curvature comb

There the curvature has no value, so the curve's smallest radius cannot be told: Measure's *Smallest radius of curvature* (app/COMMANDS.md "Measure's sketch curves, chains and coordinates") reads its comb's `straight` first (∞), then `undefined` (unavailable), else `tightest` (its radius and point). Nothing else of the comb changes: its teeth, inflections, `tightest` and `smallest` are as before, and Curvature Comb draws as before.

```json
{"query": "curvature_comb", "teeth": 2, "items": [{"sketch": "F2", "curve": "c27"}]}
→ {"combs": [{"item": 0, "kind": "sketch_curve", "straight": false, "undefined": false,
              "tightest": {"t": 0.41, "point": [-40.2, 17.3, 8.6], "curvature": 0.071, "radius": 14.1}, …}], …}
```
