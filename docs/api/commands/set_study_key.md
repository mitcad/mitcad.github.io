# `set_study_key`

Keys a joint's motion at a step of a study (Add Key).

A command of [Motion studies and contact sets › Motion study and contact set commands and queries](../topics/motion-studies-and-contact-sets.md#motion-study-and-contact-set-commands-and-queries). Run as `{"cmd": "set_study_key", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `joint` | string |  |  | yes | A joint by its uid or name |
| `motion` | one of `tx`, `ty`, `tz`, `rx`, `ry`, `rz` |  |  | yes | The joint's motion |
| `step` | number |  |  | yes | The step |
| `study` | string |  |  | yes | The motion study by its name |
| `occurrence` | string |  |  | no | A joint of a flexible occurrence's component: that occurrence (uid or name), which the key moves alone; left out: the design's own joint |
| `value` | number or string | mm or rad |  | no | The value; where the joint is when left out: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "cmd": "set_study_key",
  "joint": "Revolute1",
  "motion": "rz",
  "step": 50,
  "study": "Swing",
  "value": "45 deg"
}
```

## Result

joint, motion, step, value; occurrence for a flexible occurrence's key.

`joint`, `motion`, `step`, `value`, `occurrence` (when given); a point at the same step is replaced; undo step `Key Joint1 in Study1` (`Key Joint1 of Hinge:1 in Study1` for an occurrence)

## Also described in

- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [Motion study keys for a flexible occurrence](../topics/motion-study-keys-for-a-flexible-occurrence.md)
