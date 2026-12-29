# `cam_operation_edit`

Changes a CAM operation's fields, and with setup moves it into another setup in the same undo step: checked there as it will be, so the changes may name that setup's tool and points profile. A points profile it followed stays behind; without another one in the changes it follows the model. Router Edge milling moved without a tool takes the bit like its Router Edge's from that setup's machine.

A command of [CAM: setups, operations and machines › CAM setup and operation commands](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-commands). Run as `{"cmd": "cam_operation_edit", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `changes` | object |  |  | yes | The fields to set; the optional values null to clear (model_reference {"section": "CAM: setups, operations and machines"}) |
| `operation` | integer |  |  | yes | The operation's id |
| `setup` | integer or string |  |  | no | Another setup to move it into, last there; its own when left out: its id (a number) or its name |

## Example

```json
{
  "changes": {
    "tabs": null,
    "tool": 2
  },
  "cmd": "cam_operation_edit",
  "operation": 4
}
```

```json
{
  "changes": {
    "tool": 5,
    "turning": {
      "profile": 1
    }
  },
  "cmd": "cam_operation_edit",
  "operation": 4,
  "setup": 2
}
```

```json
{
  "changes": {
    "tabs": {
      "height": "2 mm",
      "spacing": "100 mm",
      "width": "6 mm"
    }
  },
  "cmd": "cam_operation_edit",
  "operation": 4
}
```

## Result

`{}`; undo `Edit CAM Operation`. With another `setup` the operation is checked as it will be there: `changes` may name that setup's tool and [points profile](../topics/cam-points-profiles-for-turning.md#operations-that-follow-a-points-profile). `{"visible"}` alone is the operation's [eye](../topics/cam-setups-operations-and-machines.md#the-setups-and-an-operations-eye). A change of `inputs` without `flipped_outlines` carries the flips by outline ([a Contour's outlines](../topics/cam-contour.md#a-contours-outlines-and-their-sides))

## Also described in

- [Turn Threading from the thread table and the picked face](../topics/turn-threading-from-the-thread-table-and-the-picked-face.md)
- [CAM: setups, operations and machines › The setup's and an operation's eye](../topics/cam-setups-operations-and-machines.md#the-setups-and-an-operations-eye)
- [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries)
- [CAM: an operation's fields](../topics/cam-an-operations-fields.md)
- [CAM: an operation's fields › Automatic Bottom of a milling Contour and Drill](../topics/cam-an-operations-fields.md#automatic-bottom-of-a-milling-contour-and-drill)
- [CAM: Contour › A Contour's outlines and their sides](../topics/cam-contour.md#a-contours-outlines-and-their-sides)
- [CAM: Contour › Ramp down the contour](../topics/cam-contour.md#ramp-down-the-contour)
- [CAM: Adaptive Clearing](../topics/cam-adaptive-clearing.md)
- [CAM: Drill and holes › The holes of a setup's bodies](../topics/cam-drill-and-holes.md#the-holes-of-a-setups-bodies)
- [CAM: 3-axis operations](../topics/cam-3-axis-operations.md)
- [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md)
- [CAM: points profiles for turning › Operations that follow a points profile](../topics/cam-points-profiles-for-turning.md#operations-that-follow-a-points-profile)
- [CAM: the sub-spindle › Live tools on the sub-spindle](../topics/cam-the-sub-spindle.md#live-tools-on-the-sub-spindle)
- [Router Edge milling](../topics/router-edge-milling.md)
- [Waterline Finishing's Ramp](../topics/waterline-finishings-ramp.md)
- [CAM: Horizontal Finishing](../topics/cam-horizontal-finishing.md)
- [The threads CAM reads from the design](../topics/the-threads-cam-reads-from-the-design.md)
