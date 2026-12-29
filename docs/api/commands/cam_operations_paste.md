# `cam_operations_paste`

Puts copies of CAM operations into a setup, as one undo step: this design's (operations) with their picks (a points profile only within its setup), or another design's (copied) without what names something of that design (picks but the stock, holding tabs at picked positions, a points profile; an operation that cuts a Router Edge is left out). Copies made together follow each other (a rest machining its chosen operation, a V-Carve Clearance its V-Carve); beside its original a copy keeps following the same operation, else it follows none. Give operations or copied.

A command of [CAM: Copies of operations and setups](../topics/cam-copies-of-operations-and-setups.md). Run as `{"cmd": "cam_operations_paste", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` | integer or string |  |  | yes | The setup the copies go into: its id (a number) or its name |
| `copied` | array of object |  |  | no | Operations of another design, each whole as that design's cam_operations gives it (its id is only for what follows it); its tool is a number on this setup's machine |
| `index` | integer |  |  | no | The first copy's place in the setup's order, from 0; last when left out |
| `machine` | object |  |  | no | A machine with its tools put into the design first, as cam_machine_put puts it: the one the pasted operations cut on |
| `operations` | array of integer |  |  | no | Operations of this design by their ids; pasted in their setups' order |

## Example

```json
{
  "cmd": "cam_operations_paste",
  "operations": [
    3,
    4
  ],
  "setup": 2
}
```

```json
{
  "cmd": "cam_operations_paste",
  "copied": [
    {
      "id": 3,
      "kind": {
        "type": "pocket"
      },
      "name": "Pocket 1",
      "tool": 1
    }
  ],
  "index": 0,
  "setup": 1
}
```

## Result

setup, operations (the copies' ids), and by name follows_none (choose the operation to follow), needs_picks, needs_tabs, left_out, patterns_left_out (a pasted setup's) (model_reference {"section": "CAM: setups, operations and machines"})

`{setup, operations, follows_none, needs_picks, needs_tabs, left_out, patterns_left_out}`; undo `Paste CAM Operations`

## In the reference

```json
{"cmd": "cam_operations_paste", "setup": 2, "operations": [3, 4]}
{"cmd": "cam_setup_paste", "setup": 1, "name": "Setup 1 (copy)"}
```

## Also described in

- [CAM: setups, operations and machines › Duplicating an operation](../topics/cam-setups-operations-and-machines.md#duplicating-an-operation)
- [CAM: points profiles for turning › Operations that follow a points profile](../topics/cam-points-profiles-for-turning.md#operations-that-follow-a-points-profile)
- [CAM: Copies of operations and setups](../topics/cam-copies-of-operations-and-setups.md)
