# `sketch.blend_curve`

Blend Curve: a spline from the end of curve1 nearest at1 to the end of curve2 nearest at2 (both on one open curve allowed), its ends the curves' end points, with a tangent (degree 3) or smooth, curvature-continuous (degree 5) constraint at each end that keeps it attached. Lines, arcs, elliptical arcs and open splines; refused for closed curves, one end picked twice and ends that already meet. An end may be a model edge instead, named {"body", "edge"} or an open edge of a surface {"body", "free_edges": {"opening", "at"}}: projected into the sketch first as sketch.project makes it, its at [x, y, z] where it was picked; projection and blend are one undo step.

A command of [Blend Curve in a sketch](../topics/blend-curve-in-a-sketch.md). Run as `{"cmd": "sketch.blend_curve", …}`.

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

result: the editing commands' fields, `made` (the spline) and `constraints` (a `tangent` or `smooth` at each end, after a `coincident` for an end held at a projected point)

## Refusals and errors

- Lines, arcs, elliptical arcs and open splines; refused for closed curves, one end picked twice and ends that already meet.

## In the reference

`sketch.blend_curve` joins the ends of two curves with a smooth spline that stays attached to them. One undo step, `Blend Curve in <sketch>`; the work step's kind is `blend_curve`.

```json
{"cmd": "sketch.blend_curve", "sketch": "F1", "curve1": "c3", "at1": [9, 0],
 "curve2": "c4", "at2": [20, 11], "continuity": "curvature"}
```

## Also described in

- [Project and Blend Curve take open edges of surface bodies](../topics/project-and-blend-curve-take-open-edges-of-surface-bodies.md)
- [Blend Curve in a sketch](../topics/blend-curve-in-a-sketch.md)
