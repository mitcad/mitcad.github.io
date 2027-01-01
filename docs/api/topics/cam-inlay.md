# CAM: Inlay

`{"type": "inlay", "half": "pocket" | "piece", "pocket_depth", "bottom_gap", "surface_gap", "border_width", "walls": "sloping" | "straight", "side_clearance", "sharp_corner_angle", "tolerance", "flat_stepover", "preserve_order"}`, mills only ("An Inlay is cut on a mill."): the pocket or the piece of an inlay, both from the same closed outlines, each an operation in its own setup (docs/cam.md "Inlay").

- Inputs: as a [V-Carve](../topics/cam-v-carve.md)'s, typed text and whole sketches too. The piece is cut from the outlines mirrored left to right (X) about the middle of their bounds together: everything round them within those bounds widened by `border_width`. It needs its areas at one height, or `depths.top`.
- `half` is `pocket` and `walls` `sloping` when left out.
- Lengths: `pocket_depth` more than 0, needed to generate ("Set the Inlay's Pocket Depth."); `bottom_gap` 0 or more and less than the Pocket Depth, 0.5 mm when left out; for a piece `surface_gap` more than 0, 2 mm, and `border_width` more than 0, 10 mm; `side_clearance` 0 or more, 0.1 mm. A pocket goes `pocket_depth` deep, a piece `pocket_depth − bottom_gap + surface_gap`.
- `sharp_corner_angle` (170 when left out), `tolerance` (0.01 mm) and `flat_stepover` are the V-Carve's.
- `depths.step_down` is the Maximum Stepdown from the material's surface. A piece with sloping walls needs it ("An inlay piece is cut from solid material: set its Maximum Stepdown."), a pocket is one pass without it, and with straight walls it is the calculator's when left out.
- No `depths.bottom` or `stock_to_leave` ("An Inlay has no Bottom or Stock to Leave: its Pocket Depth and gaps set how deep it goes."); `stepover` with straight walls only.
- The tool: a V-Carve's with sloping walls, a flat end mill with straight ones ("Straight walls of an Inlay need a flat end mill."). Straight walls have every corner of both halves rounded to the tool's radius: use one diameter for both.
- Generate refuses a V-bit whose cone or flutes end before the whole depth ("The V-bit's cone is 3 mm high and has to reach 3.5 mm deep: use a larger V-bit or a smaller Pocket Depth or Surface Gap."), gaps narrower than its flat tip, and outlines that cross, overlap or share an edge. The setup then has no program, also not of its clearance tools alone.
- A [V-Carve Clearance](../topics/cam-v-carve-clearance.md) clears for an Inlay as for a V-Carve: its `v_carve` is the Inlay's operation id.
- `cam_operation_auto` gives `inlay_bottom_gap`, `inlay_surface_gap`, `inlay_border_width` and `inlay_side_clearance` beside the V-Carve's values.
- A MitCad from before Inlay does not know this kind.

```json
[
  {"cmd": "cam_operation_add", "setup": 1, "operation": {"kind": {"type": "inlay", "pocket_depth": 5}, "tool": 3, "inputs": [{"kind": "region", "sketch": "F7", "region": "r{t2}"}], "depths": {"top": 0, "step_down": 1}}},
  {"cmd": "cam_operation_add", "setup": 2, "operation": {"kind": {"type": "inlay", "half": "piece", "pocket_depth": 5, "surface_gap": 1}, "tool": 3, "inputs": [{"kind": "region", "sketch": "F7", "region": "r{t2}"}], "depths": {"top": 0, "step_down": 1}}}
]
```
