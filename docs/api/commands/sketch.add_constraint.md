# `sketch.add_constraint`

Adds a constraint; a coincident between two curves' end points merges them into one point. A point of coincident, horizontal_points, vertical_points and symmetric may be a line's or an arc's midpoint "c<n>:mid" (no point is made; it follows the curve), or the tip of a Fit Point Spline's tangent handle "c<n>:p<m>:after" or "c<n>:p<m>:before" (spline, fit point, side), as may a distance's.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.add_constraint", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `constraint` | object |  |  | yes | A constraint as in the sketch definition, without id; model_reference {"feature": "sketch"} gives each type's fields |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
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

Notes: adds the constraint; the result's `constraints` has its id; undo step `Add Constraint to Sketch1`. A curve of a kind the constraint does not take is refused in words before the solve. A `coincident` between the end points of two curves merges them into one point (see [Points that become one](../topics/sketch-commands.md#points-that-become-one)): the result has no new constraint, `removed` lists the removed point (and what the merge dropped), and `merged` is `{"kept": "p3", "removed": "p7"}`. A constraint the others already imply is refused ("the new constraint would over-constrain the sketch: …"); one they imply in part replaces the older geometric constraints it makes redundant: `removed` lists them and `implied_removed` is `[{"constraint": "k1", "type": "horizontal"}]` (see [A constraint that replaces one it makes redundant](../topics/adding-constraints-and-dimensions-to-a-sketch.md#a-constraint-that-replaces-one-it-makes-redundant)). `auto`: added only when safe, nothing else changes, else refused (see [Constraints a drawing tool adds automatically](../topics/adding-constraints-and-dimensions-to-a-sketch.md#constraints-a-drawing-tool-adds-automatically)). `check`: nothing changes; the answer `{"check": true}` (with the `merged` and `implied_removed` the command would give) says it would be added, else it is refused as it would be (see [A constraint only checked](../topics/adding-constraints-and-dimensions-to-a-sketch.md#a-constraint-only-checked)). `near`: where the curves were picked, for a `perpendicular` of a line and a spline or a curve a derived offset computes; ignored for any other constraint (see [Perpendicular to a spline at the picked place](../topics/sketch-commands.md#perpendicular-to-a-spline-at-the-picked-place))

## Refusals and errors

- A curve of a kind the constraint does not take is refused in words before the solve.
- A constraint the others already imply is refused ("the new constraint would over-constrain the sketch: …"); one they imply in part replaces the older geometric constraints it makes redundant: `removed` lists them and `implied_removed` is `[{"constraint": "k1", "type": "horizontal"}]` (see [A constraint that replaces one it makes redundant](../topics/adding-constraints-and-dimensions-to-a-sketch.md#a-constraint-that-replaces-one-it-makes-redundant)).
- `auto`: added only when safe, nothing else changes, else refused (see [Constraints a drawing tool adds automatically](../topics/adding-constraints-and-dimensions-to-a-sketch.md#constraints-a-drawing-tool-adds-automatically)).
- `check`: nothing changes; the answer `{"check": true}` (with the `merged` and `implied_removed` the command would give) says it would be added, else it is refused as it would be (see [A constraint only checked](../topics/adding-constraints-and-dimensions-to-a-sketch.md#a-constraint-only-checked)).

## Also described in

- [References between the entries of a command array](../topics/references-between-the-entries-of-a-command-array.md)
- [Feature definitions › sketch › Constraints of a sketch](../topics/feature-definitions.md#constraints-of-a-sketch)
- [Sketch commands › Points that become one](../topics/sketch-commands.md#points-that-become-one)
- [Sketch commands › Constraint commands in sketch-constraints.md](../topics/sketch-commands.md#constraint-commands-in-sketch-constraintsmd)
- [Sketch commands › Perpendicular to a spline › Perpendicular to a spline at the picked place](../topics/sketch-commands.md#perpendicular-to-a-spline-at-the-picked-place)
- [Sketch commands › Partly implied and redundant constraints](../topics/sketch-commands.md#partly-implied-and-redundant-constraints)
- [Sketch commands › Moving and copying sketch geometry › Holding moved geometry where it was dropped](../topics/sketch-commands.md#holding-moved-geometry-where-it-was-dropped)
- [Sketch commands › Mirror holds each point once](../topics/sketch-commands.md#mirror-holds-each-point-once)
- [Sketch commands › Sketch offsets › Circles tangent to derived offsets](../topics/sketch-commands.md#circles-tangent-to-derived-offsets)
- [Sketch commands › Linked Convert to Curve and Edit Convert to Curve](../topics/sketch-commands.md#linked-convert-to-curve-and-edit-convert-to-curve)
- [Sketch repair for imported outlines](../topics/sketch-repair-for-imported-outlines.md)
- [Adding constraints and dimensions to a sketch › A constraint that replaces one it makes redundant](../topics/adding-constraints-and-dimensions-to-a-sketch.md#a-constraint-that-replaces-one-it-makes-redundant)
- [Adding constraints and dimensions to a sketch › A constraint only checked](../topics/adding-constraints-and-dimensions-to-a-sketch.md#a-constraint-only-checked)
- [Adding constraints and dimensions to a sketch › Constraints a drawing tool adds automatically](../topics/adding-constraints-and-dimensions-to-a-sketch.md#constraints-a-drawing-tool-adds-automatically)
- [Adding constraints and dimensions to a sketch › Inactive constraints and dimensions](../topics/adding-constraints-and-dimensions-to-a-sketch.md#inactive-constraints-and-dimensions)
- [Kinds of sketch constraints › Coincident of a point and a circle, an arc or an ellipse](../topics/kinds-of-sketch-constraints.md#coincident-of-a-point-and-a-circle-an-arc-or-an-ellipse)
- [Kinds of sketch constraints › Tangent of a line and an ellipse](../topics/kinds-of-sketch-constraints.md#tangent-of-a-line-and-an-ellipse)
- [Kinds of sketch constraints › Symmetry of circles with fixed radii](../topics/kinds-of-sketch-constraints.md#symmetry-of-circles-with-fixed-radii)
- [Kinds of sketch constraints › Symmetry about a center point](../topics/kinds-of-sketch-constraints.md#symmetry-about-a-center-point)
- [Kinds of sketch constraints › Constraints and dimensions on control polygon segments](../topics/kinds-of-sketch-constraints.md#constraints-and-dimensions-on-control-polygon-segments)
