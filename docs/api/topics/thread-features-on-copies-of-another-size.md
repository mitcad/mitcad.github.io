# Thread features on copies of another size

A pattern or mirror that repeats a `thread` feature together with the feature it is on, and scales the copies (a `size_step`, a `scale`), cuts the thread again on each copy at the size the copy takes, as a tapped hole's copy has it ([`size_step`](../topics/feature-definitions.md#pattern-increments-boundary-and-overrides)): the size of the thread's series at or below its major diameter times the copy's factor, a custom thread's major diameter times the factor at its own pitch. This holds for a cosmetic thread (what the `threads` query lists, and the cone of a tapering one) and for a modelled one.

```json
[{"cmd": "add_feature", "def": {"type": "thread", "modeled": true,
  "faces": [{"body": "F1.b0", "face": "F2:hole0.wall"}],
  "thread": {"designation": "M10", "class": "6H"}}},
 {"cmd": "add_feature", "def": {"type": "rectangular_pattern",
  "objects": {"type": "features", "features": ["F2", "F3"]},
  "direction1": {"axis": "x", "quantity": 2, "distance": 25, "size_step": 80},
  "distance_type": "spacing"}}]
```

The copy is an M8 thread in a hole 0.8 times as wide.

- **Lengths along the axis** (`length`, `offset`, a fade's and an undercut's given ones): the feature's own on the wall of a hole that is built again with its own depth, times the factor on a face scaled whole (a boss, a hole of a `scale` about the centre of mass, a mirror's image).
- **Diameters:** a given `chamfer_diameter` and undercut diameter are multiplied by the factor. Given profile `diameters` are the original size's, so the copy has its own size's. The clearances stay as given.
- **No such thread:** a copy that no size of the series is small enough for has its hole or boss without the thread, and the pattern warns `copy <n> is left without its thread: its thread has no standard size as small as the scaled copy in the same series`. So has a copy that the size cannot be modelled on (a series with few sizes, whose next one is too small for the hole), with that reason.
- The pattern refuses a thread alone: `a thread is scaled only together with the feature it is on: add that feature to the pattern`. Fillets, chamfers and drafts among the features are refused with a scale as before.
- `compute` `optimized` cuts such copies as `adjust` does; it would copy the thread's own faces scaled, to a pitch no size has.

A copy of the original's size has the original's thread, as before. A body patterned with a scale is scaled with its modelled threads.
