# Point coordinates as expressions in 3D sketches

A 3D sketch's drawing commands take coordinates written as expressions: [Coordinates written as expressions](../topics/3d-sketch-commands.md#coordinates-written-as-expressions). The planar sketches' are in [Point coordinates as expressions](../topics/point-coordinates-as-expressions.md); this section adds the planar fields that take no expression, and the pattern centre that does.

**Planar position fields.** A field that is only read once cannot follow parameters, and a text in it is refused in words: `sketch.move`'s `by` (`"by" of a move is read once, so it cannot follow parameters: give numbers`), `from`, `to` and `rotate`'s `center` (`… give numbers or an existing point`), and `sketch.scale`'s `center`. A circular pattern's `center` (`sketch.circular_pattern`, `sketch.edit_pattern`) is a point of the sketch: written with an expression, the new centre point is held by signed `horizontal_distance` and `vertical_distance` dimensions from the origin in both coordinates (a number coordinate as a length of its own, `"0 mm"`) instead of being fixed, so that the pattern follows the parameters:

```json
{"cmd": "sketch.circular_pattern", "sketch": "F1", "entities": ["c1"], "center": ["w/2", 0], "count": 6}
```
