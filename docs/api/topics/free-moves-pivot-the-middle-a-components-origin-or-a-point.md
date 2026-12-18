# Free Move's Pivot: the middle, a component's origin or a point

GitHub mitcad/. A `free_values` transform (section "Free Move by values" in `commands-3.md`) of a `move` or a `move_occurrence` keeps what its pivot is, so that Move/Copy's and Pose Component's panel opens with the same **Pivot**:

```json
{"type": "move_occurrence", "occurrences": ["O1"],
 "transform": {"type": "free_values", "x": 5, "y": 0, "z": 0,
               "x_angle": 0, "y_angle": 0, "z_angle": "90 deg",
               "pivot": [100, 0, 0], "pivot_kind": "component_origin"}}
{"type": "move", "bodies": ["F2.b0"],
 "transform": {"type": "free_values", "x": 0, "y": 0, "z": 0,
               "x_angle": 0, "y_angle": 0, "z_angle": "90 deg",
               "pivot_kind": "point", "pivot_point": "F3"}}
```

- `pivot_kind`: `middle` (the default, left out when written; every free move of an earlier version), `component_origin` or `point`. With `middle` and `component_origin` the pivot is `pivot`'s numbers, as before: the panel writes the middle of what moves, or the origin of the first moved occurrence where it is placed in the feature's component (for bodies the origin of the feature's component).
- With `point`, `pivot_point` is the pivot: a point reference as Point to Point's `from` (a vertex, a construction or sketch point, the origin, a circular edge for its center), with `pivot_point_occurrence` when it was picked in another component's occurrence. The model resolves it where the feature finds it, so the move follows the point when it moves; `pivot` is not used. A preview reports the resolved point for the panel's handles, `"motion": {"type": "free_pivot", "pivot": [x, y, z]}` (the feature's component's coordinates), and Save as Component freezes a point of another component as the fixed point there, as it does Point to Point's points.
- Refused in words: `a free move about a point needs its pivot point` (`point` without `pivot_point`) and `a free move has a pivot point only when it turns about a point` (`pivot_point` with another kind).
- Move Face's Free Move has no Pivot: its panel edits only a free move about the middle.
