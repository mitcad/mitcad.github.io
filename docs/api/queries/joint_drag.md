# `joint_drag`

Tells where the occurrences would move, and the joints' values, if an occurrence were dragged from a point to a target or toward the pointer's ray, without moving anything.

A query of [Joints › Commands and queries](../topics/joints.md#commands-and-queries). Asked as `{"query": "joint_drag", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` |  |  |  |  |  |
| `point` |  |  |  |  | `target` or `ray` (as `drag_occurrence`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "from": [
    28.7,
    35,
    15
  ],
  "occurrence": "Pinion:1",
  "point": [
    30,
    30,
    15
  ],
  "query": "joint_drag",
  "target": [
    26,
    39,
    15
  ]
}
```

```json
{
  "occurrence": "Cap:1",
  "point": [
    1,
    0,
    7.584
  ],
  "query": "joint_drag",
  "target": [
    1,
    0,
    7.584
  ]
}
```

```json
{
  "occurrence": "Component2:1",
  "point": [
    100,
    75,
    40
  ],
  "query": "joint_drag",
  "ray": {
    "direction": [
      -0.577,
      0.577,
      -0.577
    ],
    "origin": [
      400,
      -200,
      380
    ]
  }
}
```

## Result

`placements` (the occurrences that would move: `occurrence`, `name`, `transform` rows in the parent component), `values` (per joint uid of the parent component, its motions' values), `design` (each moved path from the root and its 4 x 4 `transform` in the design), inside a flexible occurrence also `flexed` and `flexible_values`; changes nothing

## Refusals and errors

- An occurrence a `move_occurrence` or `capture_position` before the marker places keeps its own placement: the drag is kept when the joints, with their start values, put it where the drag left it, else refused (`capture the position instead`).

## In the reference

- `drive_joint` edits the joint's `position`: a parameter (`crank_angle`) makes the mechanism follow the parameter. With contact sets, `drive_joint`, `drag_occurrence` and `joint_drag` stop where bodies of a set touch (Motion studies and contact sets).
- `drag_occurrence` keeps where `joint_drag` puts the occurrences: their own placements become the dragged ones, every driven motion that moved is driven to its new value (its `position` becomes the number), and a joint whose free motions moved keeps their new values as its `start`. The joints before the marker then reproduce the dragged placements. An occurrence a `move_occurrence` or `capture_position` before the marker places keeps its own placement: the drag is kept when the joints, with their start values, put it where the drag left it, else refused (`capture the position instead`). A drag after which a joint, as-built joint, rigid group, constraint set or motion link that held would fail, recomputed in timeline order, moves nothing: `Arm:1 was not moved: where the drag would leave it, AsBuiltJoint1 would no longer hold (AsBuiltJoint1: over-constrained: …)`. (An as-built joint whose motion origin is on another occurrence is one such: the drag cannot know that its axis moves with that occurrence.)
- `joint_drag` pulls `point` toward `target` while every joint in effect at the marker in the occurrence's parent component holds (driven motions follow like free ones, limits hold), moving the other units as little as possible: as near as the joints let it. A grounded occurrence does not drag (`Crank:1 is grounded`). The joints BUILD placed its parts with keep their driven values, and a part BUILD placed does not drag (`Arm:1 stays where it was placed: move it with Placement`), but a carriage on its rail (*BUILD: drags and travel limits*). For a UI's drag preview: call it per pointer position, then `drag_occurrence` on release.

## Also described in

- [Joints › Commands and queries](../topics/joints.md#commands-and-queries)
- [Joints › Animate Joint's frames](../topics/joints.md#animate-joints-frames)
- [Joints › Flexible subassemblies](../topics/joints.md#flexible-subassemblies)
- [Joints › Placements kept rigid](../topics/joints.md#placements-kept-rigid)
- [Assembly constraints](../topics/assembly-constraints.md)
- [Contact-checked drags that stay responsive](../topics/contact-checked-drags-that-stay-responsive.md)
- [Drags start where the components are shown](../topics/drags-start-where-the-components-are-shown.md)
- [Joint drags that follow the pointer](../topics/joint-drags-that-follow-the-pointer.md)
- [Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md)
- [BUILD: drags and travel limits](../topics/build-drags-and-travel-limits.md)
- [Joints: return to the rest value on release](../topics/joints-return-to-the-rest-value-on-release.md)
