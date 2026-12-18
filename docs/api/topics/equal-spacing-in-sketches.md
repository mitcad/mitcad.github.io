# Equal spacing in sketches

An equal spacing keeps the successive intervals between independent sketch objects equal: one constraint, without copies, construction lines or chains of dimensions, and without binding the objects' sizes or shapes.

```json
{"id": "k4", "type": "equal_spacing", "anchors": ["p1", "c2", "c5", "c9"],
 "mode": "along", "direction": "c12"}
{"id": "k5", "type": "spacing", "constraint": "k4", "value": "d3"}
```

- `anchors` (at least three, in order): a point `p<n>`, a circle or an arc `c<n>` (its centre), a line `c<n>` (its midpoint). Nothing else is an anchor (no centres of ellipses, splines or boxes); two anchors for the same point (a circle and its centre) are refused. As with any constraint on an arc's centre, a moved centre leaves the arc's ends where the solve can keep them: a radius dimension keeps its size.
- `mode`: what equal intervals mean between A-B, B-C, C-D (successive anchors only, never every pair):

| Mode | Equal quantity |
|---|---|
| `horizontal` | successive x offsets |
| `vertical` | successive y offsets |
| `along` | successive offsets projected on the direction of the line `direction` (kept as a reference, so the spacing follows the line when it turns) |
| `point_to_point` | the distances between successive anchors (a chain; it may bend) |

The directional modes compare signed offsets, so the stored order holds; nothing across their direction is constrained, and a point-to-point chain is not made straight. Alignment is a separate constraint.

- The common spacing is free unless one `spacing` dimension (`dimensions[k5].spacing`, positive, a value or an expression like any dimension) drives it: every interval is that value; no interval is a master and no other interval has a dimension. A driven `spacing` dimension measures it. At most one per constraint; removing it leaves the intervals equal with a free size; removing the constraint removes it too.
- Order: stored, and never sorted again by later geometry edits (a drag stretches the row as it is). A new or edited `horizontal`, `vertical` or `along` spacing is sorted along its direction unless `keep_order`; two anchors at the same place along it (within a millionth of the row) are refused, naming them, so the caller gives their order. A `point_to_point` chain takes the order given.
- Deleting an anchor's entity takes it out of the chain (the others keep their order and its neighbours become successive); a chain left with fewer than three anchors, or without its direction line, is removed with its dimension. No anchor reference is left dangling.
- Refused, with nothing changed: anchors that are all instances (originals or copies) of one sketch pattern (its spacing governs them: `sketch.edit_pattern`), and, like other constraints and driving dimensions, a spacing the other constraints already imply (redundant) or contradict (conflicting).
- A copy (`sketch.move` with `copy`) of all the anchors copies the constraint among the copies (a turned copy drops a horizontal or vertical one).

| Command | Fields | Notes |
|---|---|---|
| `sketch.add_equal_spacing` | `anchors`, `mode`, `direction` (a line, for `along`), `keep_order` (default false), `dimension` (default false), `spacing` (a value), `driven` (default false), `text` [x, y] | the constraint and, with `dimension`, `spacing` or `driven`, its common spacing dimension (driving with `spacing`, else with the mean of the current intervals; driven with `driven`), in one undo step `Equal Spacing in Sketch1`; result as other edits, `made` [the constraint's id] |
| `sketch.edit_equal_spacing` | `constraint` (`k4`), and any of `anchors`, `mode`, `direction`, `keep_order` | the members, their order, the mode or the direction; what is not given stays, a directional spacing is sorted again unless `keep_order`; its dimension stays and keeps driving; undo step `Edit Equal Spacing in Sketch1` |

`sketch.add_dimension` with `{"type": "spacing", "constraint": "k4"}` adds the common spacing to an existing equal spacing (measured: its first interval), `sketch.set_dimension` changes it and `sketch.remove` removes it, as for any dimension.
