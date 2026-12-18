# `joint_poses`

Tells where the occurrences a joint moves are at given values of one of its motions: the frames of an animation.

A query of [Joints › Animate Joint's frames](../topics/joints.md#animate-joints-frames). Asked as `{"query": "joint_poses", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `joint` |  |  |  |  | (uid or name) |
| `motion` |  |  |  |  | (one of its free motions) |
| `values` | value | mm or rad |  |  | (numbers: mm for a slide, radians for a turn) |
| `occurrence` |  |  |  | no | (optional: a flexible occurrence the joint moves inside, its component's joint or one of a flexible occurrence nested in it; [Flexible subassemblies](../topics/flexible-subassemblies.md)) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "joint": "Joint1",
  "motion": "rz",
  "query": "joint_poses",
  "values": [
    0.1745,
    0.3491,
    0.5236
  ]
}
```

## Result

`frames`, one per value: `placements` (the occurrences placed elsewhere in the design than the document places them: `path` of uids from the root, `transform` 4 x 4 in the design, as a preview's `placements`), `values` (per joint uid of the joint's component, its motions' values; with `occurrence`, the occurrence's joints' values there); changes nothing

## In the reference

```json
{"query": "joint_poses", "joint": "Joint1", "motion": "rz", "values": [0.1745, 0.3491, 0.5236]}
```

## Also described in

- [Joints › Animate Joint's frames](../topics/joints.md#animate-joints-frames)
- [Flexible subassemblies › Driving, dragging and animating inside a flexible occurrence](../topics/flexible-subassemblies.md#driving-dragging-and-animating-inside-a-flexible-occurrence)
- [Motion studies and contact sets › Motion previews](../topics/motion-studies-and-contact-sets.md#motion-previews)
