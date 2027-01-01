# `sketch.set_dimension`

Changes a dimension's value (a driven one becomes driving), its tolerance, or both; give at least one.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.set_dimension", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | string |  |  | yes | The dimension (k<n>) |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `tolerance` | object or null |  |  | no | Its tolerance; null: none; left out: kept |
| `value` | number or string | mm or rad |  | no | Its value: a number, a parameter's name, an expression, or name = expression: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "cmd": "sketch.set_dimension",
  "dimension": "k3",
  "sketch": "F1",
  "value": "w / 2"
}
```

```json
{
  "cmd": "sketch.set_dimension",
  "dimension": "k3",
  "sketch": "F1",
  "tolerance": {
    "code": "h6",
    "type": "fit"
  }
}
```

## Result

Notes: a `tolerance` alone leaves the value, the parameter and a driven dimension as they are (undo step `Change Tolerance in Sketch1`), and an offset's distance label takes none; a number or an expression changes the dimension's own parameter; a parameter name makes the dimension use that parameter; `name = expression` renames its parameter and sets it (see [Values](../topics/values.md)); a value that uses the dimension's own parameter keeps that parameter as a user parameter, and its bare name only moves it there (result `user_parameters`; see [Values](../topics/values.md)); a driven dimension becomes driving (its reference parameter becomes its parameter, under the same name); a radius or diameter's `switched` mark is cleared (see [Radius and diameter switched in place](../topics/kinds-of-sketch-dimensions.md#radius-and-diameter-switched-in-place)); an offset's distance label sets that offset's distance (see [One sketch dimension label per offset distance](../topics/sketch-commands.md#one-sketch-dimension-label-per-offset-distance)); a value the others already fix is refused ("the new value would over-constrain the sketch: …"); undo step `Change Dimension in Sketch1`

## Refusals and errors

- a `tolerance` alone leaves the value, the parameter and a driven dimension as they are (undo step `Change Tolerance in Sketch1`), and an offset's distance label takes none; a number or an expression changes the dimension's own parameter; a parameter name makes the dimension use that parameter; `name = expression` renames its parameter and sets it (see [Values](../topics/values.md)); a value that uses the dimension's own parameter keeps that parameter as a user parameter, and its bare name only moves it there (result `user_parameters`; see [Values](../topics/values.md)); a driven dimension becomes driving (its reference parameter becomes its parameter, under the same name); a radius or diameter's `switched` mark is cleared (see [Radius and diameter switched in place](../topics/kinds-of-sketch-dimensions.md#radius-and-diameter-switched-in-place)); an offset's distance label sets that offset's distance (see [One sketch dimension label per offset distance](../topics/sketch-commands.md#one-sketch-dimension-label-per-offset-distance)); a value the others already fix is refused ("the new value would over-constrain the sketch: …"); undo step `Change Dimension in Sketch1`

## Also described in

- [Values](../topics/values.md)
- [Parameter commands and queries › Move to User Parameters](../topics/parameter-commands-and-queries.md#move-to-user-parameters)
- [Sketch commands › Sketch offsets › One sketch dimension label per offset distance](../topics/sketch-commands.md#one-sketch-dimension-label-per-offset-distance)
- [Kinds of sketch dimensions › Signed point dimensions](../topics/kinds-of-sketch-dimensions.md#signed-point-dimensions)
- [Kinds of sketch dimensions › Tangent distance from a cutting line](../topics/kinds-of-sketch-dimensions.md#tangent-distance-from-a-cutting-line)
- [Kinds of sketch dimensions › A full circle's cap past the radius](../topics/kinds-of-sketch-dimensions.md#a-full-circles-cap-past-the-radius)
- [Kinds of sketch dimensions › Tolerances of dimensions](../topics/kinds-of-sketch-dimensions.md#tolerances-of-dimensions)
- [Kinds of sketch dimensions › Radius and diameter switched in place](../topics/kinds-of-sketch-dimensions.md#radius-and-diameter-switched-in-place)
- [Equal spacing in sketches](../topics/equal-spacing-in-sketches.md)
- [3D sketch commands › Relations and dimensions of 3D sketches](../topics/3d-sketch-commands.md#relations-and-dimensions-of-3d-sketches)
