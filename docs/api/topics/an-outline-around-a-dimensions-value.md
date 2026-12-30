# An outline around a dimension's value

`inspection_outline` marks a dimension to inspect: one rounded capsule around its value, its tolerance and its own texts, turned as they read. It is independent of the [inspection balloons](../topics/inspection-balloons-and-tables.md): it numbers nothing and adds no row to their table.

- Taken by a linear, an angle, a radius, a diameter and an ordinate dimension, of a view or of what is drawn on the sheet; anything else refuses it (`only a dimension has an inspection outline around its value`). `add_drawing_annotation` takes it, `edit_drawing_annotation` sets it with `true` and removes it with `false`, one undo step. A dimension re-attached as another type keeps it.
- The capsule reaches 0.35 letter heights above and below the texts; of several lines, and of a stacked tolerance, above the highest and below the lowest. It is drawn with the narrow line in the dimension's color, as two lines and two arcs of its group, so that the sheet and the PDF, SVG, DXF and DWG files have the same one, and it counts in its `box`.
- The layout makes room for it as for the text: the text gap (1 mm) between it and the dimension line, the arc or the shoulder, and around it in an ASME line's or arc's break. Where it would come nearer than that to an arrow, an extension line or a leader, the value goes to the nearest clear place: along the line, or away from it on the side its picks are not on (ISO), along the line or farther out on its elbow (ASME), outward or along the arc (an angle), up or out on a longer shoulder (a radius or a diameter seen end on). A radius seen from the side has its value slide only towards its rim, never past the axis to the other half. `text_offset` keeps what it was given; a drag (`move`) starts from where the value is drawn.

```json
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 3,
 "inspection_outline": true}
```

Files: the annotation's `inspection_outline`, left out when false (designs saved before have none and are drawn as before).

The application: inspection-outline.md.
