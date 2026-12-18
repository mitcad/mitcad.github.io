# `sketch.axis`

The sketch's own axis or origin as an entity: the one there is, or a new one.

A command of [The sketch's axes and origin as entities](../topics/the-sketchs-axes-and-origin-as-entities.md). Run as `{"cmd": "sketch.axis", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `axis` | one of `x`, `y`, `origin` |  |  | yes | Which |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |

## Example

```json
{
  "axis": "x",
  "cmd": "sketch.axis",
  "sketch": "F1"
}
```

## Refusals and errors

- `axis`: `"x"`, `"y"` or `"origin"` (anything else is refused: `unknown axis “z” (x, y or origin)`).

## In the reference

Constraints and dimensions refer to the sketch's own x and y axes and its origin through entities that stand for them, made on demand the first time something refers to them:

```json
{"cmd": "sketch.axis", "sketch": "F1", "axis": "x"}
→ {"entity": "c4", "new": true, "entities": ["p5", "c4"], ...}
{"cmd": "sketch.axis", "sketch": "F1", "axis": "x"}
→ {"entity": "c4", "new": false, ...}
```

- `axis`: `"x"`, `"y"` or `"origin"` (anything else is refused: `unknown axis “z” (x, y or origin)`).
- **The origin** is the sketch's fixed point stored at [0, 0] (the one drawing makes when it snaps to the origin): the first such point that is not projected. Without one, `sketch.axis` makes it.
- **An axis** is a fixed construction line from the origin point (made first when there is none) to a fixed point 100 mm along the axis. The line and that far end carry `"axis": "x"` (or `"y"`) in the sketch definition and the `sketch` query; the origin point does not. Only the line's direction counts: constraints and dimensions take it as the infinite axis (`coincident` puts a point on it, `point_line_distance` is a point's distance from it, `angle` a line's angle to it, `symmetric` mirrors about it), and as construction geometry it bounds no profile. The app draws the axis across the view instead of the line and does not show its far end (Sketch Dimension and the constraint tools).
- **One of each.** An entity that is there is returned with `"new": false`, and nothing changes: no undo step. A new one is one undo step `Axis in Sketch1`, and the result has the editing commands' fields (`entities`, `status`, …) besides `entity` and `"new": true`. The app runs it inside the action that needs it and merges the steps (`merge_undo`), so undo takes the axis back with the constraint or dimension.
- Sketches saved before have no `axis` flags and read and save as they were. Copies (move, mirror, patterns) do not copy the flag. The DXF export (`export_sketch`) leaves the axes' lines out, also with `construction`.
- **Mirror about an axis**: `sketch.mirror` takes `"axis": "x"` or `"y"` as well as a line; the axis is made (as `sketch.axis` makes it) in the mirror's own undo step `Mirror in Sketch1`, and the copies are symmetric about it. Its made line's `c` id works as any line.
- **Not redundant**: a fixed line whose both end points are fixed (an axis line, a projected line) is held in the solve by its points' fixes alone, so the sketch's `redundant` does not list it; the line stays `"fixed": true` in the definition and the `sketch` query. So is every fixed curve made only of fixed points: an arc with its centre and ends, a spline with its control or fit points (as a projection makes them). A circle or an ellipse keeps its own fix (its radius), and a set of fixes that only repeat each other (a projected arc's three points, which its own equation ties; a projected circle's centre) is not listed either.

## Also described in

- [Sketch commands › Scaling a sketch](../topics/sketch-commands.md#scaling-a-sketch)
- [Symmetry about a center point](../topics/symmetry-about-a-center-point.md)
- [Copy and paste of sketch geometry](../topics/copy-and-paste-of-sketch-geometry.md)
