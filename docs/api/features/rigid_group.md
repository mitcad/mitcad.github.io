# `rigid_group`

The feature type `rigid_group`.

A feature definition of type `rigid_group` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Rigid groups › The rigid_group feature: rigid_group](../topics/rigid-groups.md#the-rigid_group-feature-rigid_group).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `rigid_group` |  |  |  |  | (named `RigidGroup<n>`): `occurrences`, two or more members, each an occurrence path from the feature's component (`OccurrencePath`). |
| `relative` |  |  |  |  | rows of a rotation and a translation per member after the first, each in the first member's coordinates (rows as an occurrence's transform), recorded at the marker when the group is added or its… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "occurrences": [
      "O2",
      "O3"
    ],
    "type": "rigid_group"
  }
}
```

## In the reference

```json
{"type": "rigid_group", "occurrences": ["O2", "O3"]}
```

- `rigid_group` (named `RigidGroup<n>`): `occurrences`, two or more members, each an occurrence path from the feature's component (`OccurrencePath`). A member of one level is an occurrence placed in the component; it reads and saves as its uid (`"O3"`). Longer members reach the parts of Flexible placements, as a joint's sides do: `"O1/O4"` is Base:1 inside the Flexible placement Switch:1. Members may lie at different levels: occurrences placed in the component together with parts of Flexible placements in it (a bracket of the root with `Switch:1/Base:1`), or parts of two Flexible placements (`Switch:1/Base:1` with `Switch:2/Cap:1`) ([Rigid groups across levels](../topics/rigid-groups.md#rigid-groups-across-levels)).
- `relative`: rows of a rotation and a translation per member after the first, each in the first member's coordinates (rows as an occurrence's transform), recorded at the marker when the group is added or its members change; it holds the members there from the group's point on, also when the joints before it moved them apart ([How rigid groups hold](../topics/rigid-groups.md#how-rigid-groups-hold)). A group without it (designs saved without the record) joins its members as they are where it comes in the timeline.
- **Checks.** `a rigid group has at least two occurrences`; an empty member (`a rigid group's member is a component placed in it`); a member listed twice (`occurrence O3 is listed more than once`); `relative` with another count than one per member after the first (`the recorded placements do not match the occurrences: one for each occurrence after the first`) or a placement that is not finite or not a rotation and a translation (`the recorded placements must be rotations and translations`).
- From its point of the timeline the members move as one: the joints after it move them together, and a `move_occurrence` of one member moves the others by the same motion (`capture_position` sets each occurrence it lists). A group with a grounded member stays where it is: a move of another member fails (`Base:1 is grounded`).
- Like joint features, a group recomputes nothing of the bodies and is never written to the result store. It is saved as a feature.
- **Members by level**: the members by the chain of Flexible placements they lie in (all but the last of the path; empty for those placed in the component), in the order the members first name the chains; `across_levels` says there is more than one. `within` is the first member's chain (the chain of a group of one level). `placed` gives the members' last occurrences; `own` the occurrences of a group of the component's own occurrences (None when a member is longer); `joined_in_component` gives the members placed in the component when two or more are (they are one unit there, of a group across levels too): the code that joins or grounds a component's top-level occurrences (`held_group_mates`, the Flexible default's `moves_inside`, the linked tree's mechanism joints, the carriages that follow, the solver bodies of an extrusion's joint motion) takes those; Move to Component's rigid group offer takes each member by the first of its path ([Rigid groups across levels](../topics/rigid-groups.md#rigid-groups-across-levels)).
