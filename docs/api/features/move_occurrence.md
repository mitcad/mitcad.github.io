# `move_occurrence`

A `move_occurrence` moves occurrences of components in their parent: Move/Copy of components, and Pose Component's result.

A feature definition of type `move_occurrence` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › move_occurrence](../topics/feature-definitions.md#move_occurrence).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrences` |  |  |  |  | the occurrences to move, children of the feature's component. |
| `transform` |  |  |  |  | any motion of a move, all of them rigid; points and axes may be picked on other components with their occurrences (Points and axes picked in other components), a point on a moved occurrence where it… |
| `parent_occurrence` |  |  |  | no | (optional): the absolute path of the occurrence of the feature's component (the moved occurrences' parent) the points were picked through. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "occurrences": [
      "O2"
    ],
    "transform": {
      "type": "translate_xyz",
      "x": 0,
      "y": 0,
      "z": 30
    },
    "type": "move_occurrence"
  }
}
```

## In the reference

A `move_occurrence` moves occurrences of components in their parent: Move/Copy of components, and Pose Component's result.

```json
{"type": "move_occurrence", "occurrences": ["O2"],
 "transform": {"type": "translate_xyz", "x": 0, "y": 0, "z": 30}}
```

- `occurrences`: the occurrences to move, children of the feature's component.
- `transform`: any motion of a [move](../topics/feature-definitions.md#motions-of-a-move), all of them rigid; points and axes may be picked on other components with their occurrences ([Points and axes picked in other components](../topics/feature-definitions.md#points-and-axes-picked-in-other-components)), a point on a moved occurrence where it was before the move.
- `parent_occurrence` (optional): the absolute path of the occurrence of the feature's component (the moved occurrences' parent) the points were picked through. Root-level points and axes (both points of Point to Point picked at the root level) are taken into the feature's component through it when none of the motion's paths passes through an occurrence of that component. Move/Copy writes it when that component is used more than once; a path that does not end in an occurrence of the feature's component (moved or deleted since it was written) is not used, and the first occurrence is.

```json
{"type": "move_occurrence", "occurrences": ["O3"], "parent_occurrence": "O7",
 "transform": {"type": "point_to_point",
   "from": {"body": "F1.b0", "vertex": "V{…}"}, "from_occurrence": "",
   "to": {"body": "F2.b0", "vertex": "V{…}"}, "to_occurrence": ""}}
```

It is named `Move<n>`, like moves of bodies. A preview of it adds `placements` and `motion` ([What a move's preview reports](../topics/feature-definitions.md#what-a-moves-preview-reports)). How a move of occurrences works with joints, grounded and rigid occurrences, poses and positions is in [Components and occurrences](../topics/components-and-occurrences.md) and [Joints](../topics/joints.md).
