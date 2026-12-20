# `add_motion_link`

Adds a motion link: one joint's motion follows another's.

A command of [Motion links › Motion link commands and queries](../topics/motion-links.md#motion-link-commands-and-queries). Run as `{"cmd": "add_motion_link", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `a` | object |  |  | yes | The leading motion |
| `b` | object |  |  | yes | The following motion |
| `coupling` | object |  |  | yes | How b follows a, by its type: ratio {ratio}, gear {ra, rb, internal}, rack_pinion {radius}, screw {lead} (a size is a value or round geometry {occurrence, geometry}), cam {profile, follower, tip}; model_reference {"section": "Motion links"} |
| `as_built` | boolean |  |  | no | Without an offset: keep the joints where they are (the default for every coupling but a cam) |
| `component` | string |  |  | no | The component (uid or name) it goes into; the active component when left out |
| `name` | string |  |  | no | Its name |
| `name_by_kind` | boolean |  | `false` | no | Without a name: named after its type (Gears1, RackPinion1, Screw1, Ratio1, Cam1) instead of MotionLink<n> |
| `offset` | number or string | mm or rad |  | no | b's value where a's is zero: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `reverse` | boolean |  | `false` | no | Reverses the following motion |

## Example

```json
{
  "a": {
    "joint": "Revolute1",
    "motion": "rz"
  },
  "b": {
    "joint": "Slider1",
    "motion": "tz"
  },
  "cmd": "add_motion_link",
  "coupling": {
    "ratio": 2,
    "type": "ratio"
  }
}
```

## Result

uid, name, parameters, state, solved.

`uid`, `name`, `parameters`, `state`, `solved`; without `offset` and with `as_built`, the offset that keeps the joints where they are at the marker (b's value less what the relation gives for a's); undo step `Add MotionLink1`

## Also described in

- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [Gears › gear](../topics/gears.md#gear)
- [Motion links › Motion link commands and queries](../topics/motion-links.md#motion-link-commands-and-queries)
- [Joints and motion links named after their type](../topics/joints-and-motion-links-named-after-their-type.md)
