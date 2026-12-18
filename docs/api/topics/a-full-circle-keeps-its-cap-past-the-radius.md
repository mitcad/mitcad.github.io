# A full circle keeps its cap past the radius

A `tangent_distance` with `"side": "inside"` on a full circle (not an arc) stores the side of the line its cap is on, `"cap": "left"` or `"right"`, looking along the line from its start to its end. A depth past the radius takes the centre across the line onto that side; the cap stays where it was placed through value edits, undo, redo, a recompute and saving and opening again, where the sketch is set up again from its stored positions and the centre alone no longer tells the side.

```json
{"type": "tangent_distance", "circle": "c3", "line": "c1", "side": "inside", "cap": "left"}
```

- **Written** by `sketch.add_dimension` for a new one (the side away from the centre, where it measures when placed; a `cap` given is kept), and by `sketch.set_dimension` or Make Driving for one stored without it: the side whose depth matches the value it holds, so a depth already past the radius keeps the centre where it is. An arc gets none: its middle tells its side.
- **Stored sketches** keep their values and formulas; one without `cap` measures as before (the side away from the centre) until its value is next set. Files with `cap` need this version or later to open.
- **A line that comes to run the other way** (a projection made again from an edge that now runs the other way, two lines joined into one) turns `cap` over, so the cap stays where it is.
