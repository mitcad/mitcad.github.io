# Rectangular patterns to an object

A `rectangular_pattern`'s `distance_type` may be `"to_object"`: along each direction the extent is measured, on every recompute, from an object of the original to an object to pattern to, so that the copies follow both when the design changes.

```json
{"type": "rectangular_pattern", "objects": {"type": "features", "features": ["F4"]},
 "direction1": {"axis": "x", "quantity": 5,
                "from": {"body": "F2.b0", "face": "F4:side(c2[c1,c3])"},
                "to": {"body": "F2.b0", "face": "F2:side(c2[c1,c3])"}, "offset": 0},
 "direction2": {"axis": "y", "quantity": 3, "symmetric": true,
                "from": {"sketch": "F3", "point": "p1"}, "to": "F7"},
 "distance_type": "to_object"}
```

- Each direction of a pattern to an object has `from` and `to` and no `distance`; `offset` (a length parameter, `direction1.offset`, …) is optional, 0 when left out. `from` and `to` are references (*References*): a planar face or a plane (an origin plane, a construction plane, a fixed plane), which must be at right angles to the direction (within a cosine of 1 − 10⁻⁶), or a point (a vertex, an edge's middle or a circular edge's centre, a sketch point, a construction or origin point, a fixed point). A plane stands at its distance along the direction, a point at its projection on it.
- The measured distance D runs along the direction's axis from `from` to `to` (negative: against it). The last copy's `from` lands `offset` before `to` (past it with a negative offset): the step is sign(D) · (|D| − offset) / (quantity − 1). `symmetric`: the outermost copies on both sides lie at that distance, the step sign(D) · (|D| − offset) / ⌊quantity / 2⌋ (with an odd quantity both sides reach it; with an even one the side before the original, which has one copy more). A quantity of 1 makes no copy.
- The step is the only change: element numbering, `layout` (`two_sided` included), `suppressed_elements`, the scales and `cell_names` work as for a spacing. Each direction has its own objects.
- Refused by `add_feature` and `edit_feature`: a pattern to an object whose direction has no `from` (`direction 1 has no face, edge or point to measure from`), no `to` (`direction 1 has no object to pattern to`) or a `distance` (`direction 1 patterns to an object and has no distance of its own`); a spacing or extent whose direction has no `distance` (`direction 1 has no distance`) or has `from`, `to` or `offset`; an object that is not a face, a plane, an edge or a point (an axis, a body, sketch curves); a `path_pattern` with `to_object` (`a pattern on a path is spaced or spread over an extent, not patterned to an object`).
- The pattern fails, its message in words and the object's place painted, when an object is no longer in the design (`direction 1, the object to pattern to is no longer in the design`: its body or feature deleted or suppressed), when a face or plane is not at right angles to the direction or a face is not planar, when `from` already lies level with `to`, and when the offset is as long as the distance or longer.
- Patterns saved with `spacing` or `extent` read and save as before (`distance` stays, no `from`, `to` or `offset`).

The Rectangular Pattern panel's Distance Type To Object builds it (app/COMMANDS.md "Rectangular Pattern To Object").
