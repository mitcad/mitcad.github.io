# `cam_operation_duplicate`

Copies a CAM operation with its values and references right after it in its setup (or into another setup at index, checked as a move into it is: its tool on that machine, the flips), named with the next free number (" (2)", " (3)"…) and not generated yet. A rest machining after a chosen operation and a V-Carve Clearance follow the same operation as the original; in another setup they follow none (cam_operations_paste copies several that follow each other), nor does a turning operation its points profile.

A command of [CAM: setups, operations and machines › CAM setup and operation commands](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-commands). Run as `{"cmd": "cam_operation_duplicate", …}`.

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

`{"operation": id}`: [a copy](../topics/cam-setups-operations-and-machines.md#duplicating-an-operation) right after it, or in `setup` at `index`; undo `Duplicate CAM Operation`

## Also described in

- [CAM: setups, operations and machines › Duplicating an operation](../topics/cam-setups-operations-and-machines.md#duplicating-an-operation)
- [CAM: toolpath patterns and Sort by Tool › Toolpath patterns](../topics/cam-toolpath-patterns-and-sort-by-tool.md#toolpath-patterns)
- [CAM: points profiles for turning › Operations that follow a points profile](../topics/cam-points-profiles-for-turning.md#operations-that-follow-a-points-profile)
- [CAM: Copies of operations and setups](../topics/cam-copies-of-operations-and-setups.md)
