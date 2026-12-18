# `set_datum_screen_size`

Draws a construction plane or axis at a size on the screen whatever the zoom (on), or in millimetres again (off); only the drawing changes, its display size is kept.

A command of [Feature definitions › construction_plane, construction_axis, construction_point › Display size and Keep Screen Size](../topics/feature-definitions.md#display-size-and-keep-screen-size). Run as `{"cmd": "set_datum_screen_size", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `on` | boolean | mm |  | yes | true: a size on the screen; false: its size in millimetres |
| `uid` | string |  |  | yes | The construction plane or axis |

## Example

```json
{
  "cmd": "set_datum_screen_size",
  "on": true,
  "uid": "F3"
}
```

## Result

undo step `Keep Screen Size Plane1` / `Model Size Plane1` unless nothing changes; nothing recomputed

## Refusals and errors

- The design file keeps it on the feature (`"screen_size": true`, left out when off; another value is refused, one on another feature type reads without it), a copy of the feature keeps it, deleting the feature forgets it, a design comparison lists it as a `screen_size` change and an exported script sets it with `set_datum_screen_size`.

## In the reference

- `set_datum_screen_size` changes only the drawing: the datum, what sketches and features use, and its `display_size` (the size it is drawn at when the switch goes off again) stay as they are; the `drawn` extent is still the size in millimetres. It is off for every feature until set. The design file keeps it on the feature (`"screen_size": true`, left out when off; another value is refused, one on another feature type reads without it), a copy of the feature keeps it, deleting the feature forgets it, a design comparison lists it as a `screen_size` change and an exported script sets it with `set_datum_screen_size`.

## Also described in

- [Feature definitions › construction_plane, construction_axis, construction_point › Display size and Keep Screen Size](../topics/feature-definitions.md#display-size-and-keep-screen-size)
- [Datum queries: datums and datum](../topics/datum-queries-datums-and-datum.md)
