# `sketch.set_signed`

Makes a horizontal or vertical distance signed (b - a) or not; the point stays.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.set_signed", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | string |  |  | yes | The dimension (k<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `signed` | boolean |  | `true` | no | Signed |

## Example

```json
{
  "cmd": "sketch.set_signed",
  "dimension": "k3",
  "sketch": "F1"
}
```

## Result

Notes: signed measures `b - a` along the axis; the point stays where it is: a driving value is negated where `b` lies on the negative side (see [Signed point dimensions](../topics/kinds-of-sketch-dimensions.md#signed-point-dimensions)); undo step `Change Dimension in Sketch1`

## Also described in

- [Kinds of sketch dimensions › Signed point dimensions](../topics/kinds-of-sketch-dimensions.md#signed-point-dimensions)
