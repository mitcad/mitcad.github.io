# `sketch.drag`

Pulls geometry as far as the constraints allow.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.drag", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `by` | array of number | mm |  | no | An offset [dx, dy]: [x, y] in mm, sketch coordinates (numbers only) |
| `entities` | array of string |  |  | no | Instead of entity: a selection dragged together by by |
| `entity` | string |  |  | no | A point (with to) or a curve (with by, radius, or from and to) |
| `from` | array of number | mm |  | no | The grabbed point of a curve, with to: an ellipse's rim changes the radii its held points leave free: [x, y] in mm, sketch coordinates (numbers only) |
| `radius` | number | mm |  | no | A circle's or arc's target radius, mm |
| `to` | array of number | mm |  | no | A point's target, or where a curve's grabbed point (from) goes: [x, y] in mm, sketch coordinates (numbers only) |

## Example

```json
{
  "cmd": "sketch.drag",
  "entity": "p3",
  "sketch": "F1",
  "to": [
    12,
    4
  ]
}
```

## Result

Notes: pulls as far as the constraints allow; a derived offset's curve or point pulls its source chain by as much; `entities` drags a selection together (see [Dragging a selection](../topics/sketch-commands.md#dragging-a-selection)); an ellipse's rim by `from` and `to` changes the radii its held points leave free (see Dragging an ellipse's rim)

## In the reference

The positions, curves and status come from the sketch's last evaluation while it succeeded and was made from the definition and the parameter values the document has now (the definition the result cache keeps with the evaluation, and the values it read). A sketch with projections, one that failed, is rolled back or suppressed, or whose definition or values changed since is solved by the query, with the same result. The document also keeps the last answers, each with the sketch's definition, its evaluation, warnings and the parameters it was made from: asked again while none of them changed, the query answers at once. A drag's edit stores the drag's own solve instead of solving its result again, so one `sketch.drag` solves twice: the drag and the recompute.

## Also described in

- [Feature definitions › sketch](../topics/feature-definitions.md#sketch)
- [Commands › Undo, revisions and the saved state](../topics/commands.md#undo-revisions-and-the-saved-state)
- [Sketch commands](../topics/sketch-commands.md)
- [Sketch commands › Dragging a selection](../topics/sketch-commands.md#dragging-a-selection)
- [Sketch commands › Placed dimension values follow translated geometry](../topics/sketch-commands.md#placed-dimension-values-follow-translated-geometry)
- [Dragging an ellipse's rim](../topics/dragging-an-ellipses-rim.md)
