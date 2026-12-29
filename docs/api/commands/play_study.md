# `play_study`

Moves the joints to a study's values at a step.

A command of [Motion studies and contact sets › Motion study and contact set commands and queries](../topics/motion-studies-and-contact-sets.md#motion-study-and-contact-set-commands-and-queries). Run as `{"cmd": "play_study", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `step` | number |  |  | yes | The step |
| `study` | string |  |  | yes | The motion study by its name |

## Example

```json
{
  "cmd": "play_study",
  "step": 25,
  "study": "Swing"
}
```

## Result

the joints' values, study, step; contact when a contact set stopped it.

`values` (per joint uid, per motion), `flexible` (when keys for flexible occurrences are played: per occurrence uid, joint uid and motion), `fraction`, `contact` (when a contact stopped it), `study`, `step`; the keyed joints driven from where they are straight to their values at the step, stopping at the first contact, and kept: one undo step `Play Study1`

## Also described in

- [Motion studies and contact sets › Motion studies, contact sets and contact](../topics/motion-studies-and-contact-sets.md#motion-studies-contact-sets-and-contact)
- [Joints and motion studies checked for collisions](../topics/joints-and-motion-studies-checked-for-collisions.md)
- [Motion study keys for a flexible occurrence](../topics/motion-study-keys-for-a-flexible-occurrence.md)
- [Import and export › Animated USDZ](../topics/import-and-export.md#animated-usdz)
- [Import and export › Saving an assembly as a single body](../topics/import-and-export.md#saving-an-assembly-as-a-single-body)
