# `sketch.blend_curve`

Blend Curve: a spline from the end of curve1 nearest at1 to the end of curve2 nearest at2 (both on one open curve allowed), its ends the curves' end points, with a tangent (degree 3) or smooth, curvature-continuous (degree 5) constraint at each end that keeps it attached. Lines, arcs, elliptical arcs and open splines; refused for closed curves, one end picked twice and ends that already meet. An end may be a model edge instead, named {"body", "edge"} or an open edge of a surface {"body", "free_edges": {"opening", "at"}}: projected into the sketch first as sketch.project makes it, its at [x, y, z] where it was picked; projection and blend are one undo step.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.blend_curve", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at1` | array of number |  |  | yes | Near the end of curve1 to join: [x, y] in sketch coordinates, or of a model edge [x, y, z] where it was picked, in its component's coordinates |
| `at2` | array of number |  |  | yes | Near the end of curve2 to join, as at1 |
| `curve1` | string or object |  |  | yes | The first curve (c<n>), or a model edge {"body", "edge"} or {"body", "free_edges"} |
| `curve2` | string or object |  |  | yes | The second curve (c<n>), or curve1 again, or a model edge |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `continuity` | one of `tangent`, `curvature` |  |  | no | tangent (G1, the default) or curvature (G2) |
| `linked` | boolean |  | `true` | no | A model edge's projection follows the edge; false: a fixed copy whose source is remembered |
| `occurrence1` | string |  |  | no | Another component's edge for curve1: the occurrence path that shows it |
| `occurrence2` | string |  |  | no | Another component's edge for curve2: the occurrence path that shows it |

## Example

```json
{
  "at1": [
    9,
    0
  ],
  "at2": [
    20,
    11
  ],
  "cmd": "sketch.blend_curve",
  "continuity": "curvature",
  "curve1": "c3",
  "curve2": "c4",
  "sketch": "F1"
}
```

## Result

made (the spline), constraints.

Notes: Blend Curve: a spline from one curve end to the other, its ends the curves' end points, held by a `tangent` (degree 3) or `smooth` (degree 5) constraint at each end; a model edge is projected into the sketch first, as `sketch.project` makes it; refused for closed curves, a curve a derived offset computes, one end picked twice and ends that already meet; the editing commands' fields, `made` (the spline) and `constraints`; undo step `Blend Curve in <sketch>`; see [Blend Curve in a sketch](../topics/sketch-commands.md#blend-curve-in-a-sketch)

## Refusals and errors

- Blend Curve: a spline from one curve end to the other, its ends the curves' end points, held by a `tangent` (degree 3) or `smooth` (degree 5) constraint at each end; a model edge is projected into the sketch first, as `sketch.project` makes it; refused for closed curves, a curve a derived offset computes, one end picked twice and ends that already meet; the editing commands' fields, `made` (the spline) and `constraints`; undo step `Blend Curve in <sketch>`; see [Blend Curve in a sketch](../topics/sketch-commands.md#blend-curve-in-a-sketch)
- Lines, arcs, elliptical arcs and open splines; refused for closed curves, one end picked twice and ends that already meet.

## Also described in

- [Sketch commands › Blend Curve in a sketch](../topics/sketch-commands.md#blend-curve-in-a-sketch)
- [Projections › Projecting an open edge of a surface body](../topics/projections.md#projecting-an-open-edge-of-a-surface-body)
- [Geometry a later feature moves](../topics/geometry-a-later-feature-moves.md)
