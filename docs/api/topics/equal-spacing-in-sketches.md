# Equal spacing in sketches

An equal spacing keeps the successive intervals between independent sketch objects equal: one constraint, without copies, construction lines or chains of dimensions, and without binding the objects' sizes or shapes.

| Command | Fields | Notes |
|---|---|---|
| `sketch.add_equal_spacing` | `sketch`, `anchors`, `mode`, `direction` (a line, for `along` only), `keep_order` (default false), `dimension` (default false), `spacing` (a value), `driven` (default false), `text` [x, y] (where the dimension's value is shown) | the constraint and, with `dimension`, `spacing` or `driven`, its common spacing dimension (driven with `driven`; else driving, with `spacing` or the mean of the current intervals), in one undo step `Equal Spacing in Sketch1`; result as other edits, `made` [the constraint's id]. Refused with nothing changed when it or its dimension is implied by the others, even in part, or contradicts them |
| `sketch.edit_equal_spacing` | `sketch`, `constraint` (`k4`), and any of `anchors`, `mode`, `direction`, `keep_order` | the members, their order, the mode or the direction; what is not given stays (a mode other than `along` drops the direction), a directional spacing is sorted again unless `keep_order`; its dimension stays and keeps driving; undo step `Edit Equal Spacing in Sketch1`; `made` [the constraint's id]. Refused as `sketch.add_equal_spacing` is, and for a constraint that is no equal spacing (`k3 is not an equal spacing`) |

```json
{"cmd": "sketch.add_equal_spacing", "sketch": "F1", "anchors": ["p1", "p2", "p3"], "mode": "horizontal", "spacing": 10}
{"cmd": "sketch.edit_equal_spacing", "sketch": "F1", "constraint": "k7", "mode": "vertical"}
```

In the definition:

```json
{"id": "k4", "type": "equal_spacing", "anchors": ["p1", "c2", "c5", "c9"],
 "mode": "along", "direction": "c12"}
{"id": "k5", "type": "spacing", "constraint": "k4", "value": "d3"}
```

- `anchors` (at least three, in order): a point `p<n>`, a circle or an arc `c<n>` (its centre), a line `c<n>` (its midpoint). Nothing else is an anchor (no centres of ellipses, splines or boxes); an anchor listed twice, or two anchors for the same point (a circle and its centre), are refused. As with any constraint on an arc's centre, a moved centre leaves the arc's ends where the solve can keep them: a radius dimension keeps its size.
- `mode`: what equal intervals mean between A-B, B-C, C-D (successive anchors only, never every pair):

| Mode | Equal quantity |
|---|---|
| `horizontal` | successive x offsets |
| `vertical` | successive y offsets |
| `along` | successive offsets projected on the direction of the line `direction` (kept as a reference, so the spacing follows the line when it turns) |
| `point_to_point` | the distances between successive anchors (a chain; it may bend) |

The directional modes compare signed offsets, so the stored order holds; nothing across their direction is constrained, and a point-to-point chain is not made straight. Alignment is a separate constraint. `along` needs `direction`, a line that is not one of the anchors; the other modes take none.

- The common spacing is free unless one `spacing` dimension (`dimensions[k5].spacing`, positive, a value or an expression like any dimension) drives it: every interval is that value; no interval is a master and no other interval has a dimension. A driven `spacing` dimension measures it. At most one per constraint; removing it leaves the intervals equal with a free size; removing the constraint removes it too. `sketch.add_dimension` with `{"type": "spacing", "constraint": "k4"}` adds it to an existing equal spacing (measured: its first interval), `sketch.set_dimension` changes it and `sketch.remove` removes it, as for any dimension.
- Order: stored, and never sorted again by later geometry edits (a drag stretches the row as it is). A new or edited `horizontal`, `vertical` or `along` spacing is sorted along its direction unless `keep_order`; two anchors at the same place along it (within a millionth of the row) are refused, naming them, so the caller gives their order. A `point_to_point` chain takes the order given.
- Deleting an anchor's entity takes it out of the chain (the others keep their order and its neighbours become successive); a chain left with fewer than three anchors, or without its direction line, is removed with its dimension. No anchor reference is left dangling.
- Refused, with nothing changed: anchors that are all instances (originals or copies) of one sketch pattern (its spacing governs them: `sketch.edit_pattern`), a spacing (or its dimension) the other constraints imply, even in part: any rise of the redundant count (redundant, "the equal spacing would over-constrain the sketch: …", naming the constraints it follows from in the detail; `require_spacing_needed`), unlike a plain constraint, which is added while it still takes a degree of freedom away ([A constraint that replaces one it makes redundant](../topics/adding-constraints-and-dimensions-to-a-sketch.md#a-constraint-that-replaces-one-it-makes-redundant)); and a spacing the others contradict (conflicting). An equal spacing is never removed to make room for a new constraint ([A constraint that replaces one it makes redundant](../topics/adding-constraints-and-dimensions-to-a-sketch.md#a-constraint-that-replaces-one-it-makes-redundant)).
- A copy (`sketch.move` with `copy`) of all the anchors copies the constraint among the copies (a turned copy drops a horizontal or vertical one).
- Inactive, it takes its spacing dimension with it ([Inactive constraints and dimensions](../topics/adding-constraints-and-dimensions-to-a-sketch.md#inactive-constraints-and-dimensions)); a placed spacing value moves with its constraint's anchors ([Placed dimension values follow translated geometry](../topics/kinds-of-sketch-dimensions.md#placed-dimension-values-follow-translated-geometry)).
