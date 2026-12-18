# `set_joint_shown`

The eye of a joint's or an as-built joint's row: its frames drawn in the view, display state the design keeps. Its component's Joints folder shown (set_folder_visible, folder joints) draws every joint of it whatever their own eyes say. One undo step unless nothing changes.

A command of [Joints › Joints drawn in the view](../topics/joints.md#joints-drawn-in-the-view). Run as `{"cmd": "set_joint_shown", …}`.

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

## Result

`{}`; one undo step `Show Joint1` (`Hide Joint1`), none when it is so already

## Refusals and errors

- Any other feature is refused (`Sketch1 is not a joint whose frames can be shown`): a constraint set, a rigid group and a motion link have no frame of their own, and a joint origin has its light bulb (`set_feature_visible`).

## In the reference

```json
{"cmd": "set_joint_shown", "joint": "F7", "shown": true}
{"cmd": "set_folder_visible", "component": "C1", "folder": "joints", "visible": true}
```

- `set_joint_shown` turns a joint's own eye on or off. Any other feature is refused (`Sketch1 is not a joint whose frames can be shown`): a constraint set, a rigid group and a motion link have no frame of their own, and a joint origin has its light bulb (`set_feature_visible`). A uid that is not in the design: `F9 does not exist`.

## Also described in

- [Joints › Joints drawn in the view](../topics/joints.md#joints-drawn-in-the-view)
- [Visibility and display](../topics/visibility-and-display.md)
- [Visibility and display › The eyes of a component's folders](../topics/visibility-and-display.md#the-eyes-of-a-components-folders)
