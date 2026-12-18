# `cam_operation_duplicate`

Copies a CAM operation with its values and references right after it in its setup (or into another setup at index, checked as a move into it is: its tool on that machine, the flips), named with the next free number (" (2)", " (3)"…) and not generated yet.

A command of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Run as `{"cmd": "cam_operation_duplicate", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `operation` | integer |  |  | yes | The operation's id |
| `index` | integer |  |  | no | The copy's place in that setup's order, from 0; last when past the end |
| `setup` | integer or string |  |  | no | Another setup to put the copy in; right after the operation when left out: its id (a number) or its name |

## Example

```json
{
  "cmd": "cam_operation_duplicate",
  "operation": 4
}
```

```json
{
  "cmd": "cam_operation_duplicate",
  "index": 0,
  "operation": 4,
  "setup": 2
}
```

## Result

operation (the copy's id).

`{"operation": id}`: a copy right after it (or in `setup` at `index`, checked as a move into it is: its tool on that machine, the flips; in no pattern there), named with the next free number, not generated yet; undo `Duplicate CAM Operation` (its section)

## Also described in

- [CAM: Duplicate an operation](../topics/cam-duplicate-an-operation.md)
- [CAM: toolpath patterns (PT1)](../topics/cam-toolpath-patterns-pt1.md)
