# `motion_pose`

Gives where a joint driven to a value, or a motion study at a step, puts the occurrences it moves, with links, constraints and flexible occurrences following; the design stays as it is.

A query of [Interference over a motion](../topics/interference-over-a-motion.md). Asked as `{"query": "motion_pose", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `motion` |  |  |  |  | as above |
| `at` | value | mm or rad |  |  | (the joint's value in mm or radians, or the study's step) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "at": 12.5,
  "motion": {
    "study": "Study1"
  },
  "query": "motion_pose"
}
```

## Result

`at`, `placements`: `path` (an occurrence, by ids) and `transform` (4×4, row by row) of each occurrence that the motion places elsewhere there than the design does

## Also described in

- [Joints and motion studies checked for collisions](../topics/joints-and-motion-studies-checked-for-collisions.md)
