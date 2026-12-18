# `remove_study_key`

Removes a joint motion's key at a step, or every key of the motion.

A command of [Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md). Run as `{"cmd": "remove_study_key", …}`.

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

## Also described in

- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [A linked design's part frames and study keys of flexible occurrences](../topics/a-linked-designs-part-frames-and-study-keys-of-flexible-occurrences.md)
