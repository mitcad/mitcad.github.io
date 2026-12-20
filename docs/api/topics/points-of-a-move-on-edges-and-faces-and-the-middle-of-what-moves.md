# Points of a move on edges and faces, and the middle of what moves

The points of a move's motion (`point_to_point`'s `from` and `to`, `point_to_position`'s `point`, `free_values`' `pivot_point`) take, besides points, vertices, sketch points and circular edges (their centers):

- a straight edge: its middle;
- a planar face: its middle on its plane, the center of its area (all pieces of a split face), the same point as a joint origin's Face center ([Joint origins](../topics/joints.md#joint-origins)). A flat face whose surface is stored as a spline (within 1e-6 mm of a plane) is a planar face here too. A face that is not planar is refused when the move is evaluated ("the face is not planar: pick a planar face, an edge or a point").

Each may be picked in another component with its `*_occurrence` path, as any point of a motion ([Points and axes picked in other components](../topics/feature-definitions.md#points-and-axes-picked-in-other-components)). Other features that take points keep their own rules: a face is a point only here.

`point_to_point` takes `origin`: `point` (the default, left out of the definition: from `from`) or `middle`: the motion starts from the middle of what moves, and `from` (with `from_occurrence`) is left out (a definition with both is refused: "a move from the middle of what moves has no origin point"). The middle is that of the box around

- a `move`'s bodies, where they are before the motion (curves alone have no middle: "what moves has no extent, so it has no middle: pick an origin point");
- a `move_occurrence`'s occurrences with what is placed in them, and every occurrence of the same component that a rigid group in effect before the move joins to one of them ([Rigid groups](../topics/rigid-groups.md)): one panel of a column of four panels in a rigid group, moved from the middle onto a base's top face, takes the column's middle there, and the other three panels with it. A rigid group inserted before the move later, or a change of its members, evaluates the move again from the new middle.

`move_face` has no middle ("faces move from a point, not from the middle of what moves: pick an origin point"). `along` keeps only one axis of the motion as for picked points: with `"along": "x"` the column centers over the face in X alone. A preview's `motion` reports the middle as `from`.

```json
{"type": "move_occurrence", "occurrences": ["O3"],
 "transform": {"type": "point_to_point", "origin": "middle",
   "to": {"body": "F1.b0", "face": "F1:top"}, "to_occurrence": "O1"}}
```

Move/Copy's panel (app/COMMANDS.md, "Move/Copy: points on edges and faces, and the middle of what moves") gives these points and the Origin choice. Code: `MoveOrigin`, `Moving`, `middle_of`, `moved_together` and `placed_point`, `resolve_move_point`, `move_point_in`.
