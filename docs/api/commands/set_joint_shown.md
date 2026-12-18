# `set_joint_shown`

The eye of a joint's or an as-built joint's row: its frames drawn in the view, display state the design keeps. Its component's Joints folder shown (set_folder_visible, folder joints) draws every joint of it whatever their own eyes say. One undo step unless nothing changes.

A command of [Joints drawn in the view by their eyes](../topics/joints-drawn-in-the-view-by-their-eyes.md). Run as `{"cmd": "set_joint_shown", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `joint` | string |  |  | yes | The joint or as-built joint |
| `shown` | boolean |  |  | yes | Drawn or not |

## Example

```json
{
  "cmd": "set_joint_shown",
  "joint": "F7",
  "shown": true
}
```

## Refusals and errors

- Any other feature is refused (`Sketch1 is not a joint whose frames can be shown`): a constraint set, a rigid group and a motion link have no frame of their own, a joint origin has its light bulb (`set_feature_visible`).

## In the reference

A joint's or an as-built joint's row has an eye, and so has each component's Joints folder: display state the design keeps, each change one undo step that recomputes nothing (as the folders' eyes). The application draws a drawn joint's frames at the marker.

```json
{"cmd": "set_joint_shown", "joint": "F7", "shown": true}
{"cmd": "set_folder_visible", "component": "C1", "folder": "joints", "visible": true}
```

- `set_joint_shown` turns a joint's own eye on or off: `Show Joint1`, `Hide Joint1`, nothing when it is so already. Any other feature is refused (`Sketch1 is not a joint whose frames can be shown`): a constraint set, a rigid group and a motion link have no frame of their own, a joint origin has its light bulb (`set_feature_visible`).
- `set_folder_visible` takes `joints`: the component's Joints folder, `Show Joints`, `Hide Joints`. Unlike the other folders it is hidden until its eye shows it, so a design saved before draws no joint.
- A joint is drawn while its own eye is on or its component's Joints folder is shown. Its occurrences' visibility, Isolate and the rest decide in the view as for other items.
- The `document` query: `display.joints`, the uids of the joints whose own eyes are on (left out when none; a deleted joint's is dropped), and in `display.folders` a component's entry `"joints": true` while its Joints folder is shown (left out when hidden). Saved in the design file under `display.shown_joints` and `display.folders.<component>.joints_shown`.
