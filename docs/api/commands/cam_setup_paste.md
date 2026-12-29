# `cam_setup_paste`

Makes a copy of a CAM setup with its operations, toolpath patterns and manual G-code, last among the setups, as one undo step: a setup of this design (setup) whole, or another design's (copied) without its bodies, fixtures, work zero and the operations' picks (a toolpath pattern's picked direction or axis comes in numbers; a pattern whose axis was not found is left out: patterns_left_out). What names an operation (a rest machining, a V-Carve Clearance, a pattern, manual G-code) names its copy. Give setup or copied.

A command of [CAM: Copies of operations and setups](../topics/cam-copies-of-operations-and-setups.md). Run as `{"cmd": "cam_setup_paste", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `copied` | object |  |  | no | A setup of another design, whole as that design's cam_setups gives it; its machine must be in this design or come as machine |
| `machine` | object |  |  | no | A machine with its tools put into the design first, as cam_machine_put puts it: the one the pasted operations cut on |
| `name` | string |  |  | no | The copy's name; the next free one when left out |
| `setup` | integer or string |  |  | no | The setup of this design to copy: its id (a number) or its name |

## Example

```json
{
  "cmd": "cam_setup_paste",
  "setup": 1
}
```

```json
{
  "cmd": "cam_setup_paste",
  "copied": {
    "id": 1,
    "name": "Top",
    "operations": []
  },
  "name": "Top (copy)"
}
```

## Result

setup (the copy's id), operations, follows_none, needs_picks, needs_tabs and left_out as cam_operations_paste gives them (model_reference {"section": "CAM: setups, operations and machines"})

The same, `setup` the copy's id; the copy is the last setup; undo `Paste CAM Setup`

## In the reference

```json
{"cmd": "cam_operations_paste", "setup": 2, "operations": [3, 4]}
{"cmd": "cam_setup_paste", "setup": 1, "name": "Setup 1 (copy)"}
```

## Also described in

- [CAM: points profiles for turning › Operations that follow a points profile](../topics/cam-points-profiles-for-turning.md#operations-that-follow-a-points-profile)
- [CAM: Copies of operations and setups](../topics/cam-copies-of-operations-and-setups.md)
