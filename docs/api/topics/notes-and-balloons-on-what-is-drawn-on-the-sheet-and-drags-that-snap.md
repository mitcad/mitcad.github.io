# Notes and balloons on what is drawn on the sheet, and drags that snap

A note and a balloon point at what is drawn on a sheet too, as the dimensions, center marks and centerlines of [Annotations of what is drawn on the sheet](../topics/annotations-of-what-is-drawn-on-the-sheet.md) do.

**`add_drawing_annotation`** without a `view`, on a `sheet`, of the type `note` or `balloon`, takes one drawn pick or sheet point: a point (a line's or an arc's end, a circle's center) or a line, an arc or a circle whole. Its arrow goes on the point, or on a line's middle; `at` is where the note's text or the balloon's circle goes.

```json
{"cmd": "add_drawing_annotation", "drawing": "D1", "sheet": 0,
 "type": "note", "picks": [{"item": 3, "point": "end"}], "at": [25, 85],
 "text": "CHECK"}
```

- A note takes its `text` (needed) and its `style`; a balloon takes its number as its `text`. A balloon given none gets the sheet's next number: one more than the highest of the sheet's parts lists' rows and its other balloons on what is drawn. A blank number is refused.
- Refused in words: two picks ("a note's arrow points at one line, circle or point drawn on the sheet"), a letter, a frame, a finish, a weld, a terminator, an edge break or a tolerance ("a note of what is drawn on the sheet has its text, a height and a place only").
- The undo labels: `Add note 10 to D1`, `Add balloon 11 to D1`.
- The sheet's entry in the `drawing` query lists it with `"view": null`, its `drawn` pick, `text` and `label`.

**`edit_drawing_annotation`** of one takes `text` (a balloon's number), a note's `style`, `height`, `at`, `move`, `text_offset`, `picks` (re-attached, its arrow then on its new pick's point nearest its text) and `slide`: the arrow slides along the drawn line, arc or circle it points at, its text or circle staying (`at` and `tip_along` set as a view's leader's). A slide on a point, or past a line's end, changes nothing and answers its `warning` (`the arrow is on a point and cannot slide`). Others are refused in words ("… has its text, a height, a place and its arrow's place only"). The undo label of a move or a slide: `Move note 10 of D1`.

The note or balloon follows what it points at: a rectangle's corner dragged takes its arrow along, its text keeping its offset from it.

**`drawing_snap` of a drag** (`edit_drawing_annotation` with `move`) of an annotation of what is drawn on the sheet snaps as a view's annotation's does ([`drawing_snap`](../topics/drawing-annotations-commands-and-queries.md#drawing_snap)), on the sheet at 1:1, the box beyond which a dimension is placed that of the drawn items it picks (a rectangle's side with the whole rectangle):

- a linear, angle, radius or diameter dimension to the spacing of the dimension of its family placed by hand last in the drawing, a view's or one of what is drawn (the higher id), and to multiples of it: `{"move", "snapped": true, "spacing", "multiple", "from"}`; while Snap to Grid is on, to the sheet's grid instead (`"grid": step`); with its `preview` (`group` and `box`) where it goes;
- a note's leader to multiples of 45 degrees (`"angle"`), its text on the grid's line across it while Snap to Grid is on;
- a balloon's circle to the sheet's grid while it is on, with its `preview`;
- `"free": true`: as dragged.

A new dimension's placing click (`drawing_snap` of an `add_drawing_annotation` without a view) snaps to the same spacing when Snap to Grid is off and the click is not free.

The application: app/COMMANDS.md.
