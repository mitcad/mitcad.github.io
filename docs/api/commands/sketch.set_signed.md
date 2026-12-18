# `sketch.set_signed`

Makes a horizontal or vertical distance signed (b - a) or not; the point stays.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.set_signed", …}`.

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

Notes: the point stays where it is: a driving value is negated where `b` lies on the negative side (see Signed point dimensions)

## Also described in

- [Signed point dimensions](../topics/signed-point-dimensions.md)
