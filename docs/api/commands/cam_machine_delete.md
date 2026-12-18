# `cam_machine_delete`

Deletes one of the design's machines; refused while a setup uses it.

A command of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Run as `{"cmd": "cam_machine_delete", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `machine` | string |  |  | yes | The machine's id |

## Example

```json
{
  "cmd": "cam_machine_delete",
  "machine": "router"
}
```

## Result

`{}`; refused while a setup uses it; undo `Delete CAM Machine`

## Refusals and errors

- `{}`; refused while a setup uses it; undo `Delete CAM Machine`
- Deletes one of the design's machines; refused while a setup uses it.
