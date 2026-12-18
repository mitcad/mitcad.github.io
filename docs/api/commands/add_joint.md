# `add_joint`

Adds a joint: origin a on geometry of one occurrence joined to origin b on another's.

A command of [Joints › Commands and queries](../topics/joints.md#commands-and-queries). Run as `{"cmd": "add_joint", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `a` | object |  |  | yes | The first origin (the occurrence that moves) |
| `b` | object |  |  | yes | The second origin |
| `kind` | one of `rigid`, `revolute`, `slider`, `cylindrical`, `pin_slot`, `planar`, `ball` |  |  | yes | The joint's kind: its free motions |
| `angle` | number or string | mm or rad |  | no | An angle about the joint's z axis: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `component` | string |  |  | no | The component (uid or name) it goes into; the active component when left out |
| `flip` | boolean |  | `false` | no | Flips the joint's z axis |
| `limits` | object | mm or rad |  | no | The free motions' limits, keyed by motion (tx, ty, tz: mm; rx, ry, rz: radians), each a number or an expression ("30 deg"): {"min", "max", "rest"} each, all optional |
| `name` | string |  |  | no | Its name; default the next Joint<n> |
| `offset` | number or string | mm or rad |  | no | An offset along the joint's z axis: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `position` | object | mm or rad |  | no | The values the free motions are driven to, keyed by motion (tx, ty, tz: mm; rx, ry, rz: radians), each a number or an expression ("30 deg") |
| `slide_axis` | one of `x`, `y`, `z` |  | `z` | no | A slider's axis in the joint's frame |
| `start` | object | mm or rad |  | no | The motions' values where the joint starts, keyed by motion (tx, ty, tz: mm; rx, ry, rz: radians), each a number or an expression ("30 deg") (numbers only) |
| `x_offset` | number or string | mm or rad |  | no | An offset along the joint's x axis as angle turns it: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `y_offset` | number or string | mm or rad |  | no | An offset along the joint's y axis as angle turns it: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "a": {
    "geometry": "z",
    "occurrence": "Arm:1"
  },
  "b": {
    "geometry": "z"
  },
  "cmd": "add_joint",
  "kind": "revolute"
}
```

```json
{
  "a": {
    "geometry": "xy",
    "occurrence": "Carriage:1"
  },
  "b": {
    "geometry": "xy"
  },
  "cmd": "add_joint",
  "kind": "slider",
  "limits": {
    "tx": {
      "max": "stroke",
      "min": 0
    }
  },
  "name": "Slide",
  "position": {
    "tx": 10
  },
  "slide_axis": "x"
}
```

## Result

uid, name, parameters, state, solved.

`uid`, `name`, `parameters` (created), `state`, `solved`

## Also described in

- [Joints › Kinds and frames](../topics/joints.md#kinds-and-frames)
- [Joints › Feature definitions](../topics/joints.md#feature-definitions)
- [Joints › The component that holds the picks](../topics/joints.md#the-component-that-holds-the-picks)
- [A linked design's part frames and study keys of flexible occurrences](../topics/a-linked-designs-part-frames-and-study-keys-of-flexible-occurrences.md)
- [A joint origin on a point aimed along a direction](../topics/a-joint-origin-on-a-point-aimed-along-a-direction.md)
- [Joints keep a pattern's copies in line](../topics/joints-keep-a-patterns-copies-in-line.md)
- [A joint's X Offset and Y Offset](../topics/a-joints-x-offset-and-y-offset.md)
- [Mount frames](../topics/mount-frames.md)
- [Joints: return to the rest value on release](../topics/joints-return-to-the-rest-value-on-release.md)
- [Joints inside a library design](../topics/joints-inside-a-library-design.md)
