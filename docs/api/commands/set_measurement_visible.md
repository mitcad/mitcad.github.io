# `set_measurement_visible`

Shows or hides a measurement (its light bulb).

A command of [Measurement objects](../topics/measurement-objects.md). Run as `{"cmd": "set_measurement_visible", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The annotation (measurement) by its name (Distance1) |
| `visible` | boolean |  |  | yes |  |

## Example

```json
{
  "cmd": "set_measurement_visible",
  "name": "Distance1",
  "visible": false
}
```

## Result

undo step `Show Distance1` / `Hide Distance1` unless nothing changes

## Also described in

- [Visibility and display › The eyes of a component's folders](../topics/visibility-and-display.md#the-eyes-of-a-components-folders)
