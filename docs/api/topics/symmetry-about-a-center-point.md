# Symmetry about a center point

The center is any point of the sketch: the origin (`sketch.axis` with `"origin"` gives its point), a standalone point, a curve's end, or the midpoint of a line or an arc (`c4:mid`). A free center moves with the pair; a fixed one holds it.

```json
{"cmd": "sketch.add_constraint", "sketch": "F1",
 "constraint": {"type": "symmetric", "a": "p1", "b": "p4", "axis": "p9"}}
{"cmd": "sketch.add_constraint", "sketch": "F1",
 "constraint": {"type": "symmetric", "a": "c3", "b": "c6", "axis": "p9"}}
```

- Two points (or midpoints): the second is the first turned half a turn about the center (two degrees of freedom).
- Two lines: each end of one is opposite an end of the other, the ends paired as they are nearest when the constraint is added (four degrees of freedom). Two endpoint pairs constrained one by one give the same relation; the lines' Symmetry about the same center after them is then refused as over-constraining.
- Two circles: the centers opposite and the radii equal; two arcs: the centers and the starts opposite, the end in the turned direction (a half turn keeps an arc's direction, so a start pairs with the other's start). With `radii: false`, chosen as for a line (see Symmetry of circles with fixed radii) when other constraints fix both radii already, only the centers and the end directions.
- Refused: a center that is one of the two points (`an entity is constrained to itself`), a curve other than a line as `axis`, two curves of different kinds, ellipses and splines (as about a line).

A line as `axis` mirrors as before, and designs written before read as they were (`"axis": "c4"`). Merging the two points of a Symmetry about a center makes the point coincident with the center. The conflict and partly-redundant texts name it "the Symmetry between two points about a point".
