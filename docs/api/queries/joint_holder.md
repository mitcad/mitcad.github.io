# `joint_holder`

Tells which component holds a set of picks for a joint, and how it relates to the active component.

A query of [Joints › The component that holds the picks](../topics/joints.md#the-component-that-holds-the-picks). Asked as `{"query": "joint_holder", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrences` |  |  |  |  | (two or more: each pick's occurrence path from the root, uids or names; `""` for the root's own geometry) |
| `component` |  |  |  |  | (the one compared with it; the active one when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "occurrences": [
    "Roller:1/Shaft:1",
    "Frame:1"
  ],
  "query": "joint_holder"
}
```

```json
{
  "occurrences": [
    "O1/O3",
    "O1/O4/O6"
  ],
  "query": "joint_holder"
}
```

## Result

`component` (the holder's uid) and `name`, `path` (the occurrence path from the root that places it, uids; `""` for the root), `active` and `active_name` (the component compared), `relation`, `picks` (per pick, in order: `path` from the holder, `top` the holder's top-level occurrence it lies in, null for the holder's own geometry, `occurrence` its name, `name` its component's name, the holder's for its own geometry), with `inside` also `whole` (a component name) and `whole_occurrence`; `error` when no joint joins the picks even there; `editable`, `linked`, `linked_name` and `flexible` ([The holder in a linked design](../topics/joints.md#the-holder-in-a-linked-design))

## Refusals and errors

- Refused: fewer than two picks, a path that does not lead from the root (`no occurrence Frame:1/X`).

## In the reference

A joint, an as-built joint, a rigid group or a constraint set moves, joins or holds only the units of its own component. Made in a sub-assembly, it cannot place that sub-assembly in its parent; made in the parent (`add_feature`'s or `add_joint`'s `component`), the same joint moves the sub-assembly's occurrence whole, its own joints and rigid groups kept ([What a joint moves in a sub-assembly](../topics/joints.md#what-a-joint-moves-in-a-sub-assembly)). The `joint_holder` query finds the lowest component that holds every pick, so that the application can offer it (app/COMMANDS.md and app/COMMANDS-2.md, "The component that holds the picks"):

- `relation`: `same` (the compared component is the holder), `inside` (it is placed under the pick of `whole_occurrence`: a joint made in it moves only its own parts, one made in the holder moves `whole` as a whole), `above` (it holds the holder: every pick lies in one of its top-level occurrences, which a joint made in it moves only whole) or `apart`.
- `error`, in words: every pick on one occurrence (`both picks are on Pin:1: a joint joins two different components`). A rigid group that joins both sides in the holder is not found here: the joint's recompute says so (`both sides move as one (a rigid group joins …)`).
- Refused: fewer than two picks, a path that does not lead from the root (`no occurrence Frame:1/X`).

```json
{"query": "joint_holder", "occurrences": ["Roller:1/Shaft:1", "Frame:1"]}
{"component": "C0", "name": "Root", "path": "", "active": "C1", "active_name": "Roller",
 "relation": "inside", "whole": "Roller", "whole_occurrence": "O1",
 "picks": [{"path": "O1/O2", "top": "O1", "occurrence": "Roller:1", "name": "Roller"},
           {"path": "O5", "top": "O5", "occurrence": "Frame:1", "name": "Frame"}]}
```

## Also described in

- [Joints › The component that holds the picks](../topics/joints.md#the-component-that-holds-the-picks)
- [Joints › The component that holds the picks › The holder in a linked design](../topics/joints.md#the-holder-in-a-linked-design)
- [Rigid groups › Rigid group command](../topics/rigid-groups.md#rigid-group-command)
