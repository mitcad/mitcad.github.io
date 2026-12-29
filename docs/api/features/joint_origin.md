# `joint_origin`

The feature type `joint_origin`.

A feature definition of type `joint_origin` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Joints › Joint features › Joint origin feature: joint_origin](../topics/joints.md#joint-origin-feature-joint_origin).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "angle": 0,
    "flip": false,
    "frame_override": {
      "origin": [
        5,
        5,
        10
      ]
    },
    "geometry": {
      "body": "F2.b0",
      "face": "F2:end(r{…})"
    },
    "offset": 0,
    "type": "joint_origin"
  }
}
```

## In the reference

```json
{"type": "joint_origin", "geometry": {"body": "F2.b0", "face": "F2:end(r{…})"},
 "frame_override": {"origin": [5, 5, 10]}, "offset": 0, "angle": 0, "flip": false}
```

- Named `JointOrigin<n>`: construction geometry of its component, a frame on `geometry` (as an [origin](../topics/joints.md#joint-origins)'s) with `frame_override`, then moved by `angle` about and `offset` along its z axis and turned over by `flip`. `offset` and `angle` are its only offsets.
- Its datum is a plane with that frame (the `datums` query; a sketch can be placed on it); joints use it as `"F9"`. Where a feature wants a line or a point (a construction axis or point, a pattern's axis, a Flex item's node, a Curve on Face's end), `"F9"` is its z axis through its origin, or its origin, as a derived part's mount frame is. It has a light bulb like construction geometry (`set_feature_visible`), not a joint's eye.
- With `mount` it is a mount frame of the part ([Mount frames](../topics/mount-frames.md)); its `pitch`, `cells` and `footprint` are numbers or values of the parameters.
