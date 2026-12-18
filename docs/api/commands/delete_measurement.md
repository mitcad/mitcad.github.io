# `delete_measurement`

Deletes a measurement.

A command of [Measurement objects](../topics/measurement-objects.md). Run as `{"cmd": "delete_measurement", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The annotation (measurement) by its name (Distance1) |

## Example

```json
{
  "cmd": "delete_measurement",
  "name": "Distance1"
}
```

## Result

undo step `Delete Distance1`
