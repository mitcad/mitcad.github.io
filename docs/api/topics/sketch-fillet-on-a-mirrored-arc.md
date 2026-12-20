# Sketch Fillet on a mirrored arc

`sketch.fillet` at a corner of a circular arc that a `symmetric` of the whole curve ties to another arc (as `sketch.mirror` ties a copied arc, or such a constraint added directly, also one of the ends only) rounds only the picked corner:

- Before the arc's end moves to the fillet, the symmetry moves to a new construction arc along the arc's old extent (its **full side**: the same centre and the old ends), as `sketch.trim` and `sketch.extend` do (`whole_full_side`). The symmetry keeps its strength (`radii`, `centres`). So the other arc keeps its ends where they were, joined to its neighbours, and its own corners can be rounded in turn, by curves or by corner points, one after another in either order or all at once.
- Either arc of the pair, and either arc of a line–arc or arc–arc corner, is handled; a line's symmetry already moved to the line's full side ([Sketch Chamfer and Fillet keep midpoints and equal lengths](../topics/sketch-commands.md#sketch-chamfer-and-fillet-keep-midpoints-and-equal-lengths)).
- The old corner stays as a point on the arc's circle. While the arc and its full side still share the arc's other end, the full side holds the corner there; the point-on-curve that a fillet of an arc otherwise adds is left out, as it would repeat that. A fillet at the arc's other end adds it, which ties the arc to the full side's circle.
- The sketch solves with no new conflict or repeat and the freedom it had; a later dimension change still moves both arcs together. Each fillet is one undo step.
