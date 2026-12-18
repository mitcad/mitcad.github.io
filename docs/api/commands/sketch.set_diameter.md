# `sketch.set_diameter`

Makes a radius dimension a diameter or a diameter a radius, in place; what uses its parameter keeps its value.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.set_diameter", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | string |  |  | yes | The dimension (k<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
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

Notes: in place, driving or driven as it is; what uses its parameter keeps its value; undo step `Make Diameter in Sketch1` / `Make Radius in Sketch1` (see Radius and diameter switched in place)

## Also described in

- [Radius and diameter switched in place](../topics/radius-and-diameter-switched-in-place.md)
