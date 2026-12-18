# `set_measurement_color`

Sets a measurement's colour.

A command of [Measurement objects](../topics/measurement-objects.md). Run as `{"cmd": "set_measurement_color", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `color` | string |  |  | yes | #rrggbb, or auto (the automatic colour) |
| `name` | string |  |  | yes | The annotation (measurement) by its name (Distance1) |

## Example

```json
{
  "cmd": "set_measurement_color",
  "color": "#ff8000",
  "name": "Distance1"
}
```

## Result

undo step `Colour of Distance1` unless nothing changes
