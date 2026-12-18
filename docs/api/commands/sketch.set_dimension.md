# `sketch.set_dimension`

Changes a dimension's value; a driven one becomes driving.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.set_dimension", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | string |  |  | yes | The dimension (k<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `value` | number or string | mm or rad |  | yes | Its value: a number, a parameter's name, an expression, or name = expression: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "cmd": "sketch.set_dimension",
  "dimension": "k3",
  "sketch": "F1",
  "value": "w / 2"
}
```

## Result

Notes: a number or an expression changes the dimension's own parameter; a parameter name makes the dimension use that parameter; `name = expression` renames its parameter and sets it (see [Values](../topics/values.md)); a value that uses the dimension's own parameter keeps that parameter as a user parameter, and its bare name only moves it there (result `user_parameters`, see [Values](../topics/values.md)); a driven dimension becomes driving (its reference parameter becomes its parameter, under the same name)

## Also described in

- [Values](../topics/values.md)
- [Move to User Parameters: a model parameter of a feature or a sketch](../topics/move-to-user-parameters-a-model-parameter-of-a-feature-or-a-sketch.md)
- [Move to User Parameters: a model parameter of a feature or a sketch › `move_to_user_parameters`](../topics/move-to-user-parameters-a-model-parameter-of-a-feature-or-a-sketch.md#move_to_user_parameters)
- [Radius and diameter switched in place](../topics/radius-and-diameter-switched-in-place.md)
- [One sketch dimension label per offset distance](../topics/one-sketch-dimension-label-per-offset-distance.md)
- [Tangent distance from a line that cuts the circle](../topics/tangent-distance-from-a-line-that-cuts-the-circle.md)
- [A full circle keeps its cap past the radius](../topics/a-full-circle-keeps-its-cap-past-the-radius.md)
- [Equal spacing in sketches](../topics/equal-spacing-in-sketches.md)
- [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md)
