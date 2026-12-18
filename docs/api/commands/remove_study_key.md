# `remove_study_key`

Removes a joint motion's key at a step, or every key of the motion.

A command of [Motion studies and contact sets › Motion study and contact set commands and queries](../topics/motion-studies-and-contact-sets.md#motion-study-and-contact-set-commands-and-queries). Run as `{"cmd": "remove_study_key", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `joint` | string |  |  | yes | A joint by its uid or name |
| `motion` | one of `tx`, `ty`, `tz`, `rx`, `ry`, `rz` |  |  | yes | The joint's motion |
| `study` | string |  |  | yes | The motion study by its name |
| `occurrence` | string |  |  | no | A joint of a flexible occurrence's component: that occurrence (uid or name), which the key moves alone; left out: the design's own joint |
| `step` | number |  |  | no | The step; every key of the motion when left out |

## Example

```json
{
  "cmd": "remove_study_key",
  "joint": "Revolute1",
  "motion": "rz",
  "step": 50,
  "study": "Swing"
}
```

## Result

`{}`; a key left without points goes; a key or point that is not there is refused; undo step `Remove Key in Study1`

## Refusals and errors

- `{}`; a key left without points goes; a key or point that is not there is refused; undo step `Remove Key in Study1`

## Also described in

- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [Motion study keys for a flexible occurrence](../topics/motion-study-keys-for-a-flexible-occurrence.md)
