# CAM: Round Finishing

A 3-axis operation (the others in [CAM: 3-axis operations](../topics/cam-3-axis-operations.md), whose bodies, boundary, defaults and refusals it shares) that finishes round shapes: domes, bowls, bosses, wheels.

`{"type": "round_finish", "pattern", "center", "outside_in", "stepover_radius", "slope"}`:

- `pattern`: `spiral` (the default), one continuous pass, its turns evenly at most the operation's `stepover` apart; or `radial`, passes along radii at most the stepover apart at the boundary's farthest point, thinned toward the center so that none comes closer to another than 0.4 of the stepover.
- `center`: a `{"kind": "point", "at", "occurrence"}` input (a vertex, a circular edge's center, a sketch point, a point); the middle of the box round the boundary when left out. On a nest's sheet each boundary takes the nearest copy's center.
- `outside_in`: true runs from the edge to the center (radial passes too), left out from the center out.
- `stepover_radius` (a length, more than 0; radial): how far from the center the radii are the stepover apart.
- `slope`: cut only where the surface is at most this steep (degrees from the horizontal); every slope when left out.

The operation's `stepover` is a tenth of the diameter when left out, `direction` is climb or conventional (climb: the material not finished yet on the right of the travel), `depths.bottom` the lowest the tool goes where nothing is under it; `depths.step_down` is not used. Radial passes are all cut the same way, so the tool goes up to the retract height between them. The tool: a flat, ball or bull nose end mill or a tapered mill with a ball tip (its default stepover a tenth of the tip). A center whose point moves marks the toolpath out of date.

```json
{"cmd": "cam_operation_add", "setup": 1, "operation": {"kind": {"type": "round_finish", "pattern": "radial", "center": {"kind": "point", "at": {"sketch": "F3", "point": "p1"}}}, "tool": 3, "stepover": 0.4, "inputs": [{"kind": "face", "body": "F2.b0", "face": "F2:end(r1)"}]}}
```

Refused in words: a center that is not a point ("The Center of a Round Finishing is a point: pick a vertex, a round edge or a sketch point."), a stepover radius not more than 0, nothing to cut ("The round finishing has nothing to cut within its boundary."), on a nest's sheet a center on none of its parts, or on several copies without a boundary to tell them by.
