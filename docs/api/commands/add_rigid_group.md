# `add_rigid_group`

Adds a rigid group: occurrences that move as one.

A command of [Joints › Commands and queries](../topics/joints.md#commands-and-queries). Run as `{"cmd": "add_rigid_group", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrences` | array of string |  |  | yes | The occurrences (uids or names, or paths from the group's component): those placed in it, or parts of one Flexible placement in it |
| `component` | string |  |  | no | The component (uid or name) it goes into; the active component when left out |
| `name` | string |  |  | no | Its name |

## Example

```json
{
  "cmd": "add_rigid_group",
  "name": "Fastener",
  "occurrences": [
    "Bolt:1",
    "Nut:1"
  ]
}
```

## Result

uid, name.

`uid`, `name`

## Also described in

- [Rigid groups on the parts of Flexible placements](../topics/rigid-groups-on-the-parts-of-flexible-placements.md)
- [Rigid groups across levels](../topics/rigid-groups-across-levels.md)
- [Rigid Groups hold where they were made](../topics/rigid-groups-hold-where-they-were-made.md)
