# `cam_setup_delete`

Deletes a CAM setup with its operations.

A command of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Run as `{"cmd": "cam_setup_delete", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` | integer or string |  |  | yes | The setup: its id (a number) or its name |

## Example

```json
{
  "cmd": "cam_setup_delete",
  "setup": 1
}
```

## Result

`{}`; with its operations; undo `Delete CAM Setup`
