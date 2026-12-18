# Tangent distance from a line that cuts the circle

A `tangent_distance` from a line that cuts the circle (or an arc's whole circle) takes `"side": "inside"`: the depth the circle reaches across the line, its radius minus the centre's distance from the line. An arc over a chord, its ends held on a line, gets its radius from that depth and the span: 10 deep over 50 is a radius of 36.25, and nothing is left free once the ends are held symmetric about a centerline.

```json
{"cmd": "sketch.add_dimension", "sketch": "F1",
 "dimension": {"type": "tangent_distance", "circle": "c3", "line": "c1", "side": "inside"},
 "value": 10}
```

- **Which side of the line.** An arc's depth is measured on the side of the line its middle is on; a circle's on the side away from its centre when it is placed, kept in `cap` (see [A full circle keeps its cap past the radius](../topics/a-full-circle-keeps-its-cap-past-the-radius.md)).
- **Measured.** The same depth in the sketch query's `measured`, in the solver and in the Sketch Dimension preview. The value must not be negative; 0 is a line touching the circle.
- **The Sketch Dimension tool** writes `inside` for a newly placed **Tangent Near** from a circle or arc to a line (a sketch line or a body edge it projects, linked) when the line cuts the circle; the preview logs `Sketch Dimension preview: tangent_distance inside 3.00`. A line clear of the circle keeps the gap, without a side, as before.
- **Stored sketches** keep what they have: a `tangent_distance` without a side measures the centre's distance minus the radius, also across a line that cuts the circle (a negative value, driven).
- **Made driving.** `sketch.set_driven` with `driven: false`, or `sketch.set_dimension` with a value, on such a driven dimension whose value is negative makes it `inside` first: it then drives the depth, starting from the depth it measures. Its reference parameter becomes its parameter as before, now reading the positive depth; when other parameters use it, the result's `notes` say so ("the dimension now measures how far the circle reaches across the line, a positive value: what uses its value reads that from now on"), with the parameters in the note's detail.
