# `cam_operation_move`

Moves a CAM operation in its setup's order, or into another setup.

A command of [CAM: setups, operations and machines › CAM setup and operation commands](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-commands). Run as `{"cmd": "cam_operation_move", …}`.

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

`{}`; undo `Move CAM Operation`. Refused: a move that splits a toolpath pattern's run

## Refusals and errors

- Refused: a move that splits a toolpath pattern's run

## Also described in

- [CAM: manual G-code › Manual G-code in a lathe setup](../topics/cam-manual-g-code.md#manual-g-code-in-a-lathe-setup)
