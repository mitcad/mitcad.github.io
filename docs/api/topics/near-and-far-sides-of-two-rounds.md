# Near and far sides of two rounds

A linear dimension measures between two circles, arcs or round faces to the near or the far side of each, chosen apart: from the top of one arc to the top of another, a wall between concentric circles, the overall height of two holes. A pick of a round picked whole keeps its side in `tangent`:

```json
{"cmd": "add_drawing_annotation", "drawing": "D1", "view": 1, "type": "linear",
 "picks": [{"body": "F2.b0", "edge": "E{F2:side(c5)|F2:end}",
            "tangent": {"side": "near", "toward": [0, 1, 0]}},
           {"body": "F2.b0", "edge": "E{F2:side(c6)|F2:end}",
            "tangent": {"side": "far", "toward": [0, 1, 0]}}],
 "along": "vertical", "at": [260, 160]}
```

- `side` is `near` or `far`, `toward` the way from the centre to where the round was clicked, in the body's coordinates.
- **The contact points are not stored.** They follow from both rounds and the dimension's direction together, in the preview (`drawing_snap`'s `ends`), the placed dimension, after an edit of `along` or `reference`, after `picks` re-attached and when the part or the view changes. The value is their distance along the direction, and the extension lines start at them.
- **Near and far** along the direction: near is the side toward the other pick's centre or point, far the side away from it. Where neither lies before the other (concentric circles; two holes in a row measured across the row), near is the side clicked and far the one opposite: concentric circles of radius 10 and 6 clicked on one side give 4 with near and near, 16 with near and far. An arc that does not reach its point gives its end nearest it.
- **The other pick** may be a round's side, its centre, an extreme point of it (`extreme`: that point, whatever the direction) or the round whole (its centre). Against a straight edge, a corner or another point the side is stored as the tangent point it always was (`extreme`, [Tangent Near and Tangent Far](../topics/picks-on-drawing-views.md#tangent-near-and-tangent-far)).
- **The direction** is `horizontal`, `vertical`, `aligned` (along the line between the centres), `parallel_to_edge` or `perpendicular_to_edge`. Left out, from the placing click as for two points; between concentric rounds vertical when placed beside them and horizontal above or below. `aligned` between concentric rounds is refused: `the centers lie on one point: choose Horizontal, Vertical or an edge for the direction`. An aligned dimension re-attached to concentric rounds takes the direction the first was clicked in.
- **`drawing_pick`** with `tangent` `near` or `far` answers such a pick when neither `from_edge` nor `from` is given, or when `other` (the pick made already, or for `pick` the one after it) is a round: `seen` the round, `tangent` the side, `at` the point clicked, `items` the round without its centre.
- Refused in words: a side of what is not round or not picked whole, a side in another annotation or series than a linear dimension between two picks, and a side alone.

Files: a pick's `tangent`, left out where there is none. Designs saved before are read and drawn as they were.

The application: drawing-tangent-sides.md.
