# `add_joint`

Adds a joint: origin a on geometry of one occurrence joined to origin b on another's.

A command of [Joints › Joint commands and queries](../topics/joints.md#joint-commands-and-queries). Run as `{"cmd": "add_joint", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `a` | object |  |  | yes | The first origin (the occurrence that moves) |
| `b` | object |  |  | yes | The second origin |
| `kind` | one of `rigid`, `revolute`, `slider`, `cylindrical`, `pin_slot`, `planar`, `ball` |  |  | yes | The joint's kind: its free motions |
| `angle` | number or string | mm or rad |  | no | An angle about the joint's z axis: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `component` | string |  |  | no | The component (uid or name) it goes into; the active component when left out |
| `flip` | boolean |  | `false` | no | Flips the joint's z axis |
| `gap` | number or string | mm or rad |  | no | Between two threaded ends (connection points with a thread): how far the outside thread's shoulder stays off the inside thread's rim, 0 or more; left out, the ends' default gap: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `limits` | object | mm or rad |  | no | The free motions' limits, keyed by motion (tx, ty, tz: mm; rx, ry, rz: radians), each a number or an expression ("30 deg"): {"min", "max", "rest"} each, all optional |
| `name` | string |  |  | no | Its name; default the next Joint<n> |
| `name_by_kind` | boolean |  | `false` | no | Without a name: named after its kind (Revolute1) instead of Joint<n> |
| `offset` | number or string | mm or rad |  | no | An offset along the joint's z axis: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `offset_from` | object |  |  | no | What x_offset, y_offset and offset are measured from, each optional; without one an offset is the plain value along the joint's axis |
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

## In the reference

```json
{"cmd": "drive_joint", "joint": "Joint1", "values": {"rz": "crank_angle", "tz": null}}
{"cmd": "drive_joint", "joint": "Joint1", "occurrence": "Hinge:1", "values": {"rz": "90 deg"}}
{"cmd": "add_joint", "kind": "rigid",
 "a": {"occurrence": "Rail:1", "geometry": {"body": "F4.b0", "edge": "E{…|…}"}},
 "b": {"occurrence": "Base:1", "geometry": {"body": "F2.b0", "edge": "E{…|…}"}},
 "x_offset": 6, "y_offset": "4 mm", "offset": -30}
```

## Also described in

- [Joints › Joint origins](../topics/joints.md#joint-origins)
- [Joints › Joint origins › Origins on a point aimed along a direction](../topics/joints.md#origins-on-a-point-aimed-along-a-direction)
- [Joints › Joint features › Joint feature: joint](../topics/joints.md#joint-feature-joint)
- [Joints › Joint commands and queries](../topics/joints.md#joint-commands-and-queries)
- [Joints › The component that holds the picks](../topics/joints.md#the-component-that-holds-the-picks)
- [Joints › Joint drags › Return to the rest value on release](../topics/joints.md#return-to-the-rest-value-on-release)
- [Joints › Joints in library designs](../topics/joints.md#joints-in-library-designs)
- [Joints and motion links named after their type](../topics/joints-and-motion-links-named-after-their-type.md)
- [Offsets measured from faces](../topics/offsets-measured-from-faces.md)
- [Gap: joints of threaded ends](../topics/gap-joints-of-threaded-ends.md)
- [Motion study keys for a flexible occurrence](../topics/motion-study-keys-for-a-flexible-occurrence.md)
- [Mount frames](../topics/mount-frames.md)
