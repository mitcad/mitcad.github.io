# `set_datum_display_offset`

Moves a construction plane's drawing within its plane; only the drawing changes. It keeps the shift when what the plane is made from moves.

A command of [Feature definitions › construction_plane, construction_axis, construction_point › Display size and Keep Screen Size](../topics/feature-definitions.md#display-size-and-keep-screen-size). Run as `{"cmd": "set_datum_display_offset", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The construction plane |
| `offset` | array or null | mm |  | no | mm along the plane's x and y axes from where it is fitted; null or left out: back there |

## Example

```json
{
  "cmd": "set_datum_display_offset",
  "offset": [
    40,
    -10
  ],
  "uid": "F3"
}
```

## Result

undo step `Move Plane1` unless nothing changes; nothing recomputed; another feature is refused (`Axis1 has no display position: …`)

## Refusals and errors

- undo step `Move Plane1` unless nothing changes; nothing recomputed; another feature is refused (`Axis1 has no display position: …`)

## Also described in

- [Visibility and display › Display size of planes and axes](../topics/visibility-and-display.md#display-size-of-planes-and-axes)
