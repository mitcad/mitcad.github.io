# `cam_operation_move`

Moves a CAM operation in its setup's order, or into another setup. Into another setup a turning operation that follows a points profile leaves it behind and follows none.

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

needs_picks (its name then, to choose its geometry; else empty).

`{"needs_picks": [name]}`: the operation when it left its [points profile](../topics/cam-points-profiles-for-turning.md#operations-that-follow-a-points-profile) behind in the other setup, else empty; undo `Move CAM Operation`. Refused: a move that splits a toolpath pattern's run

## Refusals and errors

- Refused: a move that splits a toolpath pattern's run

## Also described in

- [CAM: points profiles for turning › Operations that follow a points profile](../topics/cam-points-profiles-for-turning.md#operations-that-follow-a-points-profile)
- [CAM: manual G-code › Manual G-code in a lathe setup](../topics/cam-manual-g-code.md#manual-g-code-in-a-lathe-setup)
