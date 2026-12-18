# `play_study`

Moves the joints to a study's values at a step.

A command of [Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md). Run as `{"cmd": "play_study", …}`.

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

`values` (per joint uid, per motion), `flexible` (keys for flexible occurrences: per occurrence uid, joint uid and motion), `fraction`, `contact`; the keyed joints driven from where they are straight to their values at the step, stopping at the first contact, and kept: one undo step `Play Study1`

## In the reference

- **Motions that stop at contact:** `drive_joint`, `drag_occurrence` and the `joint_drag` query, `play_study`, and the previews below. A motion is sampled from where it starts (Drive Joint and a study's straight path: every 5° of a turn and 1 mm of a slide, at most 64 samples; a drag: every 2 mm of the grabbed point, at most 16; a study's playback: every step), each sample the document's state with the joints driven there and recomputed (the joints solved as Drive Joint solves them, so constraints and other joints follow), and at the first sample with a contact the step before it is bisected 14 times: the motion stops at the last state without one. Values are held within the joints' limits. Without contact sets nothing is sampled.

## Also described in

- [Import and export › Animated USDZ](../topics/import-and-export.md#animated-usdz)
- [A linked design's part frames and study keys of flexible occurrences](../topics/a-linked-designs-part-frames-and-study-keys-of-flexible-occurrences.md)
- [Saving an assembly as a single body](../topics/saving-an-assembly-as-a-single-body.md)
- [Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md)
