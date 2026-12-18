# `add_as_built_joint`

Joins two occurrences where they are; an origin sets the frame of the free motions.

A command of [Joints › Commands and queries](../topics/joints.md#commands-and-queries). Run as `{"cmd": "add_as_built_joint", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `a` | string |  |  | yes | The first occurrence: a path from the joint's component, uids or names |
| `b` | string |  |  | yes | The second occurrence |
| `kind` | one of `rigid`, `revolute`, `slider`, `cylindrical`, `pin_slot`, `planar`, `ball` |  |  | yes | The joint's kind: its free motions |
| `component` | string |  |  | no | The component (uid or name) it goes into; the active component when left out |
| `limits` | object | mm or rad |  | no | The free motions' limits, keyed by motion (tx, ty, tz: mm; rx, ry, rz: radians), each a number or an expression ("30 deg"): {"min", "max", "rest"} each, all optional |
| `name` | string |  |  | no | Its name |
| `origin` | object |  |  | no | The frame of the free motions |
| `position` | object | mm or rad |  | no | The values the free motions are driven to, keyed by motion (tx, ty, tz: mm; rx, ry, rz: radians), each a number or an expression ("30 deg") |
| `slide_axis` | one of `x`, `y`, `z` |  | `z` | no | A slider's axis in the joint's frame |
| `slide_direction` | object |  |  | no | A slider's line: a straight edge, a sketch line or an axis whose direction the slide_axis is turned along |
| `slide_reverse` | boolean |  | `false` | no | Slides the other way along slide_direction |

## Example

```json
{
  "a": "Arm:1",
  "b": "Base:1",
  "cmd": "add_as_built_joint",
  "kind": "revolute",
  "origin": {
    "geometry": "z",
    "occurrence": "Arm:1"
  }
}
```

## Result

uid, name, parameters, state, solved.

the same; `relative` recorded from the placements at the marker

## Also described in

- [Joints › Feature definitions](../topics/joints.md#feature-definitions)
- [A joint origin on a point aimed along a direction](../topics/a-joint-origin-on-a-point-aimed-along-a-direction.md)
- [An as-built slider along a picked line](../topics/an-as-built-slider-along-a-picked-line.md)
