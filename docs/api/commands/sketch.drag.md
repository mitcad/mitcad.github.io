# `sketch.drag`

Pulls geometry as far as the constraints allow.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.drag", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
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

Notes: pulls as far as the constraints allow; a derived offset's curve or point pulls its source chain by as much; `entities` drags a selection together in one solve (see [Dragging a selection](../topics/sketch-commands.md#dragging-a-selection)); an ellipse's rim by `from` and `to` changes the radii its held points leave free (see [Dragging an ellipse's rim](../topics/dragging-an-ellipses-rim.md)); one undo step `Drag in Sketch1`

## Refusals and errors

- `entity`: a point with `to` [x, y], or a curve with `by` [dx, dy], `radius` (a circle's or an arc's target radius, mm), or `from` [x, y] (the grabbed point of it) and `to`; or `entities` (points and curves) with `by` only, not together with `entity` (an empty list is refused)

## Also described in

- [Commands › Undo, revisions and the saved state](../topics/commands.md#undo-revisions-and-the-saved-state)
- [Feature definitions › sketch › Offsets of a sketch](../topics/feature-definitions.md#offsets-of-a-sketch)
- [Sketch commands › Dragging a selection](../topics/sketch-commands.md#dragging-a-selection)
- [Sketch queries › The sketch query](../topics/sketch-queries.md#the-sketch-query)
- [Dragging an ellipse's rim](../topics/dragging-an-ellipses-rim.md)
- [Open ends of profile curves](../topics/open-ends-of-profile-curves.md)
- [Kinds of sketch dimensions › Placed dimension values follow translated geometry](../topics/kinds-of-sketch-dimensions.md#placed-dimension-values-follow-translated-geometry)
