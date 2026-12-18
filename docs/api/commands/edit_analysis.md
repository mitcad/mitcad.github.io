# `edit_analysis`

Replaces an analysis' definition (any type add_analysis takes).

A command of [Commands › Analyses](../topics/commands.md#analyses). Run as `{"cmd": "edit_analysis", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `def` | object |  |  | yes | What the analysis is, by its type: section, print, draft, point_cloud_deviation, min_radius, minimum_distance, zebra, curvature, isocurve, environment, accessibility, interference, thickness, curvature_comb or symmetry |
| `name` | string |  |  | yes | The analysis by its name |
| `visible` | boolean |  |  | no | Shows it (hiding the others) or hides it; as it was when left out; an interference check cannot be shown |

## Example

```json
{
  "cmd": "edit_analysis",
  "def": {
    "flip": true,
    "offset": 20,
    "plane": "xz",
    "type": "section"
  },
  "name": "Section1"
}
```

## Result

undo step `Edit Section1` unless nothing changes

## Refusals and errors

- The plane is a [plane reference](../topics/references-to-geometry.md) (origin plane, construction plane, planar face, fixed plane); `add_analysis` and `edit_analysis` refuse one that is no plane at the marker, and other fields than these.
- `add_analysis` and `edit_analysis` refuse a non-zero `angle` without an `axis`, and an axis along the plane's normal; an analysis whose axis cannot be found at the marker gets the `analyses` query's `error` and cuts nothing, as a plane that cannot be found.
- `name`, `def`, `visible` (optional: true shows it and hides the others, false hides it; as it was when left out; true is refused for an interference check)

## In the reference

A `def` is `{"type": "section", "plane": <plane reference>, "offset": mm, "flip": bool}` (`offset` default 0, `flip` default false): the bodies cut at `plane` moved by `offset` along its normal, the side the normal points to cut away; `flip` reverses the normal. The plane is a [plane reference](../topics/references-to-geometry.md) (origin plane, construction plane, planar face, fixed plane); `add_analysis` and `edit_analysis` refuse one that is no plane at the marker, and other fields than these.

A section can be turned by an angle about an axis: `angle` (radians, default 0, not written when 0), `axis` (a line reference: a straight edge, a sketch line, a construction axis or an origin axis) and `axis_occurrence` (the axis' UID path from the design root, as `occurrence` is the plane's; inferred and checked the same way). The picked plane is first turned rigidly by `angle` about the axis, right-handed about the axis' direction, in design coordinates after both occurrence paths; then it is moved by `offset` along the turned normal; `flip` then reverses only the normal. An axis with angle 0 leaves the plane as it is. `add_analysis` and `edit_analysis` refuse a non-zero `angle` without an `axis`, and an axis along the plane's normal; an analysis whose axis cannot be found at the marker gets the `analyses` query's `error` and cuts nothing, as a plane that cannot be found. The `section_plane` query takes the same three fields and then also returns `axis` (`{"origin", "direction"}` in design coordinates) and the resolved `axis_occurrence`. Drawing section views cut by a Section Analysis follow its angle.

## Also described in

- [Commands › Analyses](../topics/commands.md#analyses)
- [Curvature comb: 3D sketch curves, tightest bends, a radius limit and a reading](../topics/curvature-comb-3d-sketch-curves-tightest-bends-a-radius-limit-and-a-reading.md)
- [Symmetry Check](../topics/symmetry-check.md)
- [Print analysis](../topics/print-analysis.md)
- [Draft analysis](../topics/draft-analysis.md)
- [Minimum radius analysis](../topics/minimum-radius-analysis.md)
- [Minimum distance](../topics/minimum-distance.md)
- [Surface quality analyses](../topics/surface-quality-analyses.md)
- [Interference checks kept in the document](../topics/interference-checks-kept-in-the-document.md)
- [Thickness analysis](../topics/thickness-analysis.md)
