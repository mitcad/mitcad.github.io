# `cam_operation_move`

Moves a CAM operation in its setup's order, or into another setup.

A command of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Run as `{"cmd": "cam_operation_move", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `index` | integer |  |  | yes | Its place in the setup's order, from 0 |
| `operation` | integer |  |  | yes | The operation's id |
| `setup` | integer or string |  |  | no | Another setup to move it into; its own when left out: its id (a number) or its name |

## Example

```json
{
  "cmd": "cam_operation_move",
  "index": 0,
  "operation": 4
}
```

```json
{
  "cmd": "cam_operation_move",
  "index": 1,
  "operation": 4,
  "setup": 2
}
```

## Result

`{}`; undo `Move CAM Operation`

## Also described in

- [CAM: manual G-code in a lathe setup](../topics/cam-manual-g-code-in-a-lathe-setup.md)
