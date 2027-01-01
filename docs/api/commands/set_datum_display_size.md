# `set_datum_display_size`

How large a construction plane (its square's side, or its width and height) or axis (its line) is drawn; only the drawing changes.

A command of [Visibility and display › Display size of planes and axes](../topics/visibility-and-display.md#display-size-of-planes-and-axes). Run as `{"cmd": "set_datum_display_size", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The construction plane or axis |
| `offset` | array or null |  |  | no | A plane's drawing moved in the same undo step, as set_datum_display_offset; null: back to where it is fitted; left out: as it is |
| `size` | number or array or null | mm |  | no | mm; a plane's also [width, height]; null or left out: the default size |

## Example

```json
{
  "cmd": "set_datum_display_size",
  "size": 80,
  "uid": "F3"
}
```

```json
{
  "cmd": "set_datum_display_size",
  "size": [
    220,
    30
  ],
  "uid": "F3"
}
```

## Result

undo step `Resize Plane1` / `Resize Axis1`, `Reset Size and Position Plane1` with both null; other features, construction points among them, are refused (`Point1 has no display size: …`)

## Refusals and errors

- undo step `Resize Plane1` / `Resize Axis1`, `Reset Size and Position Plane1` with both null; other features, construction points among them, are refused (`Point1 has no display size: …`)

## Also described in

- [Feature definitions › construction_plane, construction_axis, construction_point › Display size and Keep Screen Size](../topics/feature-definitions.md#display-size-and-keep-screen-size)
- [Datum queries: datums and datum](../topics/datum-queries-datums-and-datum.md)
