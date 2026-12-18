# `cam_setup_move`

Moves a CAM setup in the order.

A command of [CAM: setups, operations and machines › CAM setup and operation commands](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-commands). Run as `{"cmd": "cam_setup_move", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `index` | integer |  |  | yes | Its place in the order, from 0 |
| `setup` | integer or string |  |  | yes | The setup: its id (a number) or its name |

## Example

```json
{
  "cmd": "cam_setup_move",
  "index": 0,
  "setup": 2
}
```

## Result

`{}`; undo `Move CAM Setup`
