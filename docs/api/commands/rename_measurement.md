# `rename_measurement`

Renames a measurement.

A command of [Measurement objects](../topics/measurement-objects.md). Run as `{"cmd": "rename_measurement", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The annotation (measurement) by its name (Distance1) |
| `new_name` | string |  |  | yes | Its new name |

## Example

```json
{
  "cmd": "rename_measurement",
  "name": "Distance1",
  "new_name": "Gap"
}
```

## Result

undo step `Rename Distance1`
