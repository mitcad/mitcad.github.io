# `gravity.set`

Sets the design's direction of gravity, which Flex items hang toward: a vector, or a planar face or a plane (gravity pulls against its normal) or an axis (along it). An item that hangs goes on hanging toward the new direction.

A command of [Gravity › Commands](../topics/gravity.md#commands). Run as `{"cmd": "gravity.set", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `direction` | array of number |  |  | no | The direction as [x, y, z], any length (not zero); not with geometry |
| `geometry` | string or object |  |  | no | Instead of direction: a reference to a planar face, a plane (xy, xz, yz, a construction plane) or an axis (x, y, z, a construction axis, a straight edge, a sketch line) |
| `occurrence` | string |  |  | no | With geometry: the occurrence path the geometry was picked at, from the root |
| `reverse` | boolean |  | `false` | no | With geometry: the other way |

## Example

```json
{
  "cmd": "gravity.set",
  "direction": [
    0,
    0,
    -1
  ]
}
```

```json
{
  "cmd": "gravity.set",
  "geometry": "xy",
  "reverse": true
}
```

## Result

as the gravity query (direction, source, source_direction, hanging). model_reference {"section": "Gravity"}.

the `gravity` query's answer; undo step `Set Gravity`

## Also described in

- [Gravity › The direction of gravity](../topics/gravity.md#the-direction-of-gravity)
- [Hanging cables](../topics/hanging-cables.md)
