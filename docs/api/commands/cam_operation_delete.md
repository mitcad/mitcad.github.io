# `cam_operation_delete`

Deletes a CAM operation.

A command of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Run as `{"cmd": "cam_operation_delete", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `operation` | integer |  |  | yes | The operation's id |

## Example

```json
{
  "cmd": "cam_operation_delete",
  "operation": 4
}
```

## Result

`{}`; undo `Delete CAM Operation`

## Also described in

- [CAM: manual G-code in a lathe setup](../topics/cam-manual-g-code-in-a-lathe-setup.md)
