# CAM: Deburr

A Deburr breaks the sharp edges of the setup's bodies with a chamfer mill: every one the tool reaches from above, level or running up and down.

```json
{"cmd": "cam_operation_add", "setup": 1, "operation": {
  "kind": {"type": "deburr", "width": 0.5, "exclude_holes": {"max": 10}},
  "tool": 2, "inputs": []}}
```

- `width`: the Break Width seen from above, 0.5 mm when left out.
- `tip_offset`: how far the tip goes below the break; left out 0.5 mm for a sharp tip and 0 for a flat one.
- `min_angle`: an edge is sharp when its faces turn by at least this much, 40 degrees when left out.
- `passes`: 1 to 100, each wider than the one before.
- `edges`: what the `edges` inputs are: `picked` (left out) only those, every sharp edge without any; `all_but` every sharp edge but those.
- `only`: `outside` leaves every rim the tool would run inside of; `holes` takes the rims of round holes (seen from above) and nothing else; left out, every sharp edge.
- `exclude_holes` `{min, max}`: leaves the rims of round holes of these diameters, 0 to 10 mm when left out.
- `clearance`: how far the tool and its holder keep from the setup's fixtures, 1 mm when left out.
- Inputs: `edges` and `body`, none for all of the setup's bodies.
- Of the operation's own fields it uses `depths.bottom` (the tip goes no lower), `heights` and `direction`. It has no `step_down`, `stepover`, `stock_to_leave`, ramp, helix, tabs or leads.
- The tool an engraving cutter, a chamfer mill or a ball end mill (which has no `tip_offset`); a mill's setup only.
- `cam_operation_auto` gives `deburr_width`, `deburr_tip_offset`, `deburr_min_angle` and `deburr_clearance` with the source `set`, `default`, `sharp_tip`, `flat_tip` or `ball`.

What it leaves is told in the operation's `notes`, with how long it is and why: upright corners, an edge the tool's cone does not lie between the faces of (with the tool angle that would), an edge where the tool would touch the part, a fixture or the holder, a rim too narrow for the tool, one below the Bottom. It is an error only when nothing is left to cut.
