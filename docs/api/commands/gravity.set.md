# `gravity.set`

Sets the design's direction of gravity, which Flex items hang toward: a vector, or a planar face or a plane (gravity pulls against its normal) or an axis (along it). An item that hangs goes on hanging toward the new direction.

A command of [Gravity › Gravity commands and query](../topics/gravity.md#gravity-commands-and-query). Run as `{"cmd": "gravity.set", …}`.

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

the `gravity` query's answer; undo step `Set Gravity`. Refused: both or neither of `direction` and `geometry` (`gravity.set takes a direction or a geometry`), `occurrence` or `reverse` with a `direction` (`occurrence and reverse go with a geometry, not a direction`), a zero or not finite vector (`the direction of gravity must be a finite vector that is not zero`)

## Refusals and errors

- Refused: both or neither of `direction` and `geometry` (`gravity.set takes a direction or a geometry`), `occurrence` or `reverse` with a `direction` (`occurrence and reverse go with a geometry, not a direction`), a zero or not finite vector (`the direction of gravity must be a finite vector that is not zero`)

## In the reference

```json
{"cmd": "gravity.set", "direction": [0, 0, -1]}
{"cmd": "gravity.set", "geometry": "xy", "reverse": true}
```

The app sets and clears the direction in the Let It Hang panel ("Hanging cables"); there is no tool of its own.

## Also described in

- [Gravity › The direction of gravity](../topics/gravity.md#the-direction-of-gravity)
- [Gravity › Gravity commands and query](../topics/gravity.md#gravity-commands-and-query)
- [Hanging cables › The hanging session](../topics/hanging-cables.md#the-hanging-session)
