# `component_from_bodies`

`move_occurrence` takes the motions of `move` (rigid ones only) and is named `Move<n>` like moves of bodies; its points and axes may be on other components with the occurrence they were picked in…

A feature definition of type `component_from_bodies` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › Component features](../topics/feature-definitions.md#component-features).

## Fields

The section below describes its fields.

## Example

```json
{"type": "component_from_bodies", "bodies": ["F2.b0"]}
{"type": "move_occurrence", "occurrences": ["O2"],
 "transform": {"type": "translate_xyz", "x": 0, "y": 0, "z": 30}}
{"type": "capture_position", "positions": [{"occurrence": "O2",
 "transform": [[1, 0, 0, 0], [0, 1, 0, -50], [0, 0, 1, 0]]}]}
```

## In the reference

```json
{"type": "component_from_bodies", "bodies": ["F2.b0"]}
{"type": "move_occurrence", "occurrences": ["O2"],
 "transform": {"type": "translate_xyz", "x": 0, "y": 0, "z": 30}}
{"type": "capture_position", "positions": [{"occurrence": "O2",
 "transform": [[1, 0, 0, 0], [0, 1, 0, -50], [0, 0, 1, 0]]}]}
```

`move_occurrence` takes the motions of `move` (rigid ones only) and is named `Move<n>` like moves of bodies; its points and axes may be on other components with the occurrence they were picked in (`from_occurrence` …, [move, align, scale](../topics/feature-definitions.md#move-align-scale)), a point on a moved occurrence where it was before the move; its optional `parent_occurrence` is the occurrence of its component (the moved occurrences' parent) they were picked through, which root-level points are taken through; `capture_position` is `Position<n>`. See [Components and occurrences](../topics/components-and-occurrences.md).
