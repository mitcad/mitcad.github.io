# `sketch3d.set_dimension`

Changes a dimension's value; a driven one becomes driving.

A command of [3D sketch commands › Relations and dimensions of 3D sketches](../topics/3d-sketch-commands.md#relations-and-dimensions-of-3d-sketches). Run as `{"cmd": "sketch3d.set_dimension", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | string |  |  | yes | The dimension (k<n>) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `value` | number or string | mm or rad |  | yes | Its value: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "cmd": "sketch3d.set_dimension",
  "dimension": "k3",
  "sketch": "F1",
  "value": "w"
}
```

## Result

a number or expression changes its own parameter, a parameter's name binds it to that parameter, `name = expression` renames its parameter and sets it; a value that uses the dimension's own parameter keeps that parameter as a user parameter, and its bare name only moves it there (result `user_parameters` and `notes`, as `sketch.set_dimension`'s; see [Values](../topics/values.md)); a driven one becomes driving; `Edit Dimension`

## Also described in

- [Values](../topics/values.md)
- [3D sketch commands › Drawing in a 3D sketch › Lines past their points](../topics/3d-sketch-commands.md#lines-past-their-points)
- [3D sketch commands › Editing 3D sketches › Fillet of 3D sketches](../topics/3d-sketch-commands.md#fillet-of-3d-sketches)
- [3D sketch commands › Editing 3D sketches › Editing in the application](../topics/3d-sketch-commands.md#editing-in-the-application)
