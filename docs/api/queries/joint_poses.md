# `joint_poses`

Tells where the occurrences a joint moves are at given values of one of its motions: the frames of an animation.

A query of [Joints › Animate Joint's frames](../topics/joints.md#animate-joints-frames). Asked as `{"query": "joint_poses", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `joint` |  |  |  |  | (uid or name) |
| `motion` |  |  |  |  | (one of its free motions) |
| `values` | value | mm or rad |  |  | (numbers: mm for a slide, radians for a turn) |
| `occurrence` |  |  |  | no | (optional: a flexible occurrence the joint moves inside, [Flexible subassemblies](../topics/joints.md#flexible-subassemblies)) |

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

Animate Joint's frames of the joint inside that occurrence, for it alone ([Animate Joint's frames](../topics/joints.md#animate-joints-frames))

## Refusals and errors

- Refused for an occurrence that is not flexible (`Frame:2 is not flexible: make it Flexible to animate Joint1 in it alone`) and a joint that does not move inside it, and like the joint's own frames while contact sets apply.

## In the reference

```json
{"query": "joint_poses", "joint": "Joint1", "motion": "rz", "values": [0.1745, 0.3491, 0.5236]}
```

- **Animate Joint inside it**. `joint_poses` with `occurrence` animates a joint of the occurrence's component (or one moving inside it through nested flexible occurrences) as the occurrence moves it: the joint solver's frames in the occurrence's parent, the occurrence held, its own values the start; each frame's `values` are the occurrence's joints'. Refused for an occurrence that is not flexible (`Frame:2 is not flexible: make it Flexible to animate Joint1 in it alone`) and a joint that does not move inside it, and like the joint's own frames while contact sets apply.

## Also described in

- [Joints › Animate Joint's frames](../topics/joints.md#animate-joints-frames)
- [Joints › Flexible subassemblies](../topics/joints.md#flexible-subassemblies)
- [Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md)
