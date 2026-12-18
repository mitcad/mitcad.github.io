# `sketch.add_constraint`

Adds a constraint; a coincident between two curves' end points merges them into one point. A point of coincident, horizontal_points, vertical_points and symmetric may be a line's or an arc's midpoint "c<n>:mid" (no point is made; it follows the curve).

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.add_constraint", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `constraint` | object |  |  | yes | A constraint as in the sketch definition, without id; model_reference {"feature": "sketch"} gives each type's fields |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `auto` | boolean |  | `false` | no | Only when safe: refused when the others imply it, it conflicts or the solve moves anything |
| `check` | boolean |  | `false` | no | Nothing changes: answers {"check": true} when the constraint would be added, else refused as it would be |
| `near` | array of number | mm |  | no | Where the curves were picked, a sketch point (mm): a perpendicular of a line and a spline holds its right angle at the crossing nearest the spline's point there; other constraints ignore it |

## Example

```json
{
  "cmd": "sketch.add_constraint",
  "constraint": {
    "line": "c3",
    "type": "horizontal"
  },
  "sketch": "F1"
}
```

```json
{
  "cmd": "sketch.add_constraint",
  "constraint": {
    "entity": "p5",
    "point": "p2",
    "type": "coincident"
  },
  "sketch": "F1"
}
```

```json
{
  "cmd": "sketch.add_constraint",
  "constraint": {
    "entity": "c7",
    "point": "c3:mid",
    "type": "coincident"
  },
  "sketch": "F1"
}
```

## Result

Notes: a `coincident` between the end points of two curves merges them into one point (see [Points that become one](../topics/sketch-commands.md#points-that-become-one)): the result has no new constraint, `removed` lists the removed point (and what the merge dropped), and `merged` is `{"kept": "p3", "removed": "p7"}`; a constraint that older geometric constraints imply in part replaces them: `removed` lists them and `implied_removed` is `[{"constraint": "k1", "type": "horizontal"}]` (see [A constraint that replaces one it makes redundant](../topics/sketch-commands.md#a-constraint-that-replaces-one-it-makes-redundant)); `auto` (default false): only when safe, nothing else changes (see Constraints a drawing tool adds automatically); `check` (default false): nothing changes, the answer `{"check": true}` says it would be added, else it is refused as it would be (see [A constraint only checked](../topics/sketch-commands.md#a-constraint-only-checked)); `near` (`[x, y]`, optional): where the curves were picked, for a `perpendicular` of a line and a spline (see Perpendicular to a spline at the picked place)

## Refusals and errors

- a `coincident` between the end points of two curves merges them into one point (see [Points that become one](../topics/sketch-commands.md#points-that-become-one)): the result has no new constraint, `removed` lists the removed point (and what the merge dropped), and `merged` is `{"kept": "p3", "removed": "p7"}`; a constraint that older geometric constraints imply in part replaces them: `removed` lists them and `implied_removed` is `[{"constraint": "k1", "type": "horizontal"}]` (see [A constraint that replaces one it makes redundant](../topics/sketch-commands.md#a-constraint-that-replaces-one-it-makes-redundant)); `auto` (default false): only when safe, nothing else changes (see Constraints a drawing tool adds automatically); `check` (default false): nothing changes, the answer `{"check": true}` says it would be added, else it is refused as it would be (see [A constraint only checked](../topics/sketch-commands.md#a-constraint-only-checked)); `near` (`[x, y]`, optional): where the curves were picked, for a `perpendicular` of a line and a spline (see Perpendicular to a spline at the picked place)

## Also described in

- [Feature definitions › sketch](../topics/feature-definitions.md#sketch)
- [Sketch commands › Points that become one](../topics/sketch-commands.md#points-that-become-one)
- [Sketch commands › A constraint that replaces one it makes redundant](../topics/sketch-commands.md#a-constraint-that-replaces-one-it-makes-redundant)
- [Sketch commands › A constraint only checked](../topics/sketch-commands.md#a-constraint-only-checked)
- [Sketch commands › Symmetry of circles with fixed radii](../topics/sketch-commands.md#symmetry-of-circles-with-fixed-radii)
- [Sketch commands › Rounded corners of offsets and partly implied constraints](../topics/sketch-commands.md#rounded-corners-of-offsets-and-partly-implied-constraints)
- [Sketch commands › Holding moved geometry where it was dropped](../topics/sketch-commands.md#holding-moved-geometry-where-it-was-dropped)
- [Constraints and dimensions on control polygon segments](../topics/constraints-and-dimensions-on-control-polygon-segments.md)
- [Symmetry about a center point](../topics/symmetry-about-a-center-point.md)
- [Mirror holds each point once](../topics/mirror-holds-each-point-once.md)
- [Constraints and dimensions on Fit Point Spline handles](../topics/constraints-and-dimensions-on-fit-point-spline-handles.md)
- [Circles tangent to derived offsets](../topics/circles-tangent-to-derived-offsets.md)
- [Perpendicular to a spline at the picked place](../topics/perpendicular-to-a-spline-at-the-picked-place.md)
- [Coincident of a point and a circle, an arc or an ellipse](../topics/coincident-of-a-point-and-a-circle-an-arc-or-an-ellipse.md)
- [Tangent of a line and an ellipse](../topics/tangent-of-a-line-and-an-ellipse.md)
- [Inactive constraints and dimensions](../topics/inactive-constraints-and-dimensions.md)
- [Constraints a drawing tool adds automatically](../topics/constraints-a-drawing-tool-adds-automatically.md)
- [References between the entries of a command array](../topics/references-between-the-entries-of-a-command-array.md)
- [Auto Constrain of a sketch](../topics/auto-constrain-of-a-sketch.md)
