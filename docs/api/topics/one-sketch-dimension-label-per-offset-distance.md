# One sketch dimension label per offset distance

An exact offset (`sketch.offset` of lines, arcs and circles) holds its distance with a `line_distance` between each source line and its result and a `length` on a construction helper across the gap at each arc or circle, all on the offset's parameter. The definition keeps them all and the solve its equations; the `sketch` query marks each of these distance dimensions with `offset_label`:

```json
{"id": "k22", "type": "line_distance", "a": "c13", "b": "c21", "value": "d1",
 "offset_label": {"offset": "k20", "rank": 0}}
```

- `offset`: the offset whose distance the dimension shows; of a Symmetric pair (both sides on one parameter) the side with the lower id, so the pair has one distance. Two Sides has two, one per side.
- `rank`: the order a view takes the label in. 0 is the label; a later one is drawn only when those before it cannot be drawn. Of a Symmetric pair the first side's come first; on each side the line distances, then the lengths, each in the order they were made.

A distance dimension is one the offset holds (the ownership rule of the redundancy groups) whose value is the offset's parameter. Dimensions the user adds are never marked, also not when they use the same parameter or expression, and separate offsets with the same expression keep separate distances. Nothing is stored: a design from before this, also one saved with a single distance dimension of an offset, is marked when it is read.

`sketch.set_dimension` of a distance dimension sets the offset's distance as `sketch.edit_offset` with `distance` does (the offset, every one of its distance dimensions and a Symmetric pair's other side follow; a negative number is refused as Edit Offset refuses it). The app draws one label per `offset` in sketch mode and with Show Dimensions (app/COMMANDS.md).
