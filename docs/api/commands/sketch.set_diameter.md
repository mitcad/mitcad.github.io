# `sketch.set_diameter`

Makes a radius dimension a diameter or a diameter a radius, in place; what uses its parameter keeps its value.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.set_diameter", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | string |  |  | yes | The dimension (k<n>) |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `diameter` | boolean |  | `true` | no | Diameter (true) or radius |

## Example

```json
{
  "cmd": "sketch.set_diameter",
  "diameter": false,
  "dimension": "k3",
  "sketch": "F1"
}
```

## Result

Notes: in place: the dimension keeps its id, curve, `text` and whether it drives, the sketch keeps its size; what uses its parameter keeps its value; any other kind of dimension is refused ("the dimension is not a radius or a diameter"); switching to what it is changes nothing; undo step `Make Diameter in Sketch1` / `Make Radius in Sketch1` (see [Radius and diameter switched in place](../topics/kinds-of-sketch-dimensions.md#radius-and-diameter-switched-in-place))

## Refusals and errors

- in place: the dimension keeps its id, curve, `text` and whether it drives, the sketch keeps its size; what uses its parameter keeps its value; any other kind of dimension is refused ("the dimension is not a radius or a diameter"); switching to what it is changes nothing; undo step `Make Diameter in Sketch1` / `Make Radius in Sketch1` (see [Radius and diameter switched in place](../topics/kinds-of-sketch-dimensions.md#radius-and-diameter-switched-in-place))

## Also described in

- [Sketch commands › Constraint commands in sketch-constraints.md](../topics/sketch-commands.md#constraint-commands-in-sketch-constraintsmd)
- [Kinds of sketch dimensions › Radius and diameter switched in place](../topics/kinds-of-sketch-dimensions.md#radius-and-diameter-switched-in-place)
