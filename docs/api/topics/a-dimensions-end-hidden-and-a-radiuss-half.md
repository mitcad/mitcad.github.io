# A dimension's end hidden, and a radius's half

A dimension may hide one of its ends (ISO 129-1, ASME Y14.5: a diameter whose other side lies outside a detail view or past a half section's axis). The end hidden has neither its arrow nor its extension line; the dimension line runs from the other end's arrow to the value and 2 mm past it (under ASME, past the value's break); its value is the whole measure (Ø80, not 40). The end shown keeps its arrow's side ([Arrows inside or outside](../topics/annotations-on-drawing-views.md#arrows-inside-or-outside)), the Extension Line Gap and the ASME layout as both would.

- **`hide_end`**: `"first"` or `"second"`, by the picks' order, kept in the file (left out: both shown, as in designs saved before). A radius seen from the side has its axis's end first and the rim's second; a diameter seen from the side the rim against its `across` first; a diameter of a circle seen end on the end away from its value first. A diameter seen end on with its first end hidden runs its line from the rim on the value's side through the centre and 2 mm past it; with its second end hidden it keeps its line to the value as its leader, or, with its value inside the circle, stops 2 mm past the centre.
- Taken by a linear dimension (horizontal, vertical or aligned), a diameter (seen end on or from the side) and a radius seen from the side; anything else refuses it (`only a linear or a diameter dimension, or a radius seen from the side, hides one of its ends`), a radius of a circle seen end on too (it has one end only). `add_drawing_annotation` takes it; `edit_drawing_annotation` sets it, `null` shows both ends again, one undo step (`Edit dimension 3 of Drawing1`). A dimension re-attached as another type that takes none drops it.
- The `drawing` query's entry of such a dimension gives `end_names`: its first and its second end as the sheet shows them, `top` and `bottom` on an upright line, `left` and `right` on a level one (within about a tenth of a degree), else `first` and `second`; the application's Ends choice names them so.

A radius seen from the side (a circle seen edge on, a round face's outline) runs from the axis to the rim on the half its placing click lies on, above or below the axis as the view shows it (`at` of `add_drawing_annotation` and `edit_drawing_annotation`, and `drawing_snap`'s preview). A drag of its value across the axis (`move`) takes it to the other half, its value where the drag left it. The file keeps the half as `other_half: true` when it is the half against the circle's `across` (left out: the half it was always drawn on). An arc seen from the side keeps its radius on the half it reaches farther, whatever the click, unless it reaches about as far (within 1 % of its radius) into both: then the click's half. A side-on diameter, an end-on radius and the dimensions without these fields are placed and drawn as before.

```json
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 3,
 "hide_end": "first"}
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 3,
 "hide_end": null}
```

The application: app/COMMANDS.md.
