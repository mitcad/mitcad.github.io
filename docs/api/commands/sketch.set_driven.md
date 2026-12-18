# `sketch.set_driven`

Makes a dimension driven or driving.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.set_driven", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | string |  |  | yes | The dimension (k<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `driven` | boolean |  | `true` | no | Driven (true) or driving |

## Example

```json
{
  "cmd": "sketch.set_driven",
  "dimension": "k3",
  "sketch": "F1"
}
```

## Result

Notes: driving again keeps the measured value; driven, its own parameter becomes its reference parameter

## Also described in

- [Values](../topics/values.md)
- [Sketch commands › Rounded corners of offsets and partly implied constraints](../topics/sketch-commands.md#rounded-corners-of-offsets-and-partly-implied-constraints)
- [Tangent distance from a line that cuts the circle](../topics/tangent-distance-from-a-line-that-cuts-the-circle.md)
- [Make Driven and Make Driving on a sketch dimension](../topics/make-driven-and-make-driving-on-a-sketch-dimension.md)
