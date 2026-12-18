# `add_rigid_group`

Adds a rigid group: occurrences that move as one.

A command of [Rigid groups › Rigid group command](../topics/rigid-groups.md#rigid-group-command). Run as `{"cmd": "add_rigid_group", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrences` | array of string |  |  | yes | Two or more occurrences (uids or names, or paths from the group's component), each listed once: those placed in it, parts of its Flexible placements (a path through them), or both: members at different levels make a group across levels, joined per level and the levels held to each other |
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

`uid`, `name`; the members' placements at the marker are recorded as `relative`

## Refusals and errors

- An edit that keeps the same members in the same order keeps the record the group has; a definition that gives `relative` keeps it (one per member after the first, rigid, or the feature fails).

## In the reference

```json
{"cmd": "add_rigid_group", "occurrences": ["O1/O3", "O1/O4/O6"], "component": "C0"}
{"cmd": "add_rigid_group", "occurrences": ["O1/O3", "O7"], "component": "C0"}
```

The first gives the group of `O1/O3` and `O1/O4` (O1 Flexible, O4 rigid in O1's component); the second holds Base:1 inside the Flexible Switch:1 (O1) to Bracket:1 (O7) of the root.

- **Members from picks** (used by `add_rigid_group`; the application's Rigid Group command does the same with the `components` query's `flexible`): each pick goes down through the Flexible placements it lies in, and its member is the occurrence it reaches in the component the last of them places. Picks on Base and on Top inside Cap, both in the Flexible Switch:1, give `Switch:1/Base:1` and `Switch:1/Cap:1` (Cap is rigid in Switch: Top moves with it). Picks that lie apart each keep their own path: picks on Base inside the Flexible Switch:1 and on a bracket of the root give `Switch:1/Base:1` and the bracket, not Switch:1 whole.
- **Recorded.** `add_rigid_group`, `add_feature`, `add_feature_at`, `edit_feature`, `edit_features` and their previews give a `rigid_group` without `relative` its members' placements at the marker. An edit that keeps the same members in the same order keeps the record the group has; a definition that gives `relative` keeps it (one per member after the first, rigid, or the feature fails). Imported groups are added the same way.

## Also described in

- [Rigid groups › Rigid group command](../topics/rigid-groups.md#rigid-group-command)
