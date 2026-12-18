# Drawn rectangles edited as one

A rectangle drawn with `add_drawing_annotation` `"type": "rectangle"` (four `line`s, ids from the next free one on, in one undo step) ties its four lines: each line's file form and `drawing` query entry carries `"rectangle": <id>`, the id of its first side (the command's `annotation`). The sides, in the order of their ids, run around from the first corner, each starting where the one before ends. Lines drawn alone, and four lines stored without the tie (a file that has none), have no `rectangle` (left out of the file), and stay separate lines.

**Its corners.** `edit_drawing_annotation` with `annotation` any of its sides and `"rectangle": [[x1, y1], [x2, y2]]`, its first and third corner on the sheet (mm), draws all four sides anew along the sheet's axes, from the first corner on as `add_drawing_annotation` does, each keeping its id and pen, the tie kept; one undo step `Edit rectangle <id> of <drawing>`, answered `{"drawing", "annotation", "annotations": [its four ids]}`. Drawn in a view: a corner left where it is drawn now keeps its reference, a moved one drops it; or `refs`, four picks or nulls, one per corner (the corner each side starts at), checked as a new rectangle's are. Refused in words: an item that is no side of a rectangle ("only a rectangle drawn with the Rectangle tool takes its corners"), a rectangle one of whose sides is gone or was edited alone ("the rectangle has lost a side: its lines are edited one by one"), two corners on one side ("a rectangle has a width and a height: …"), other fields than `refs` beside it, `refs` on the sheet or not four.

**Its sides.** `move` on each of the four (the sheet's selection drag, one batch) moves the rectangle whole, the tie kept. A side given new `points` alone becomes a line of its own (its `rectangle` dropped); pen edits keep it. Copies (paste, Duplicate Sheet) tie their sides to the copy of the first side; a side copied without it is a line of its own. Prints and exports draw the sides as lines.

```json
{"cmd": "add_drawing_annotation", "drawing": "D1", "sheet": 0, "type": "rectangle",
 "points": [[20, 30], [60, 50]]}
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 3,
 "rectangle": [[20, 30], [80, 70]]}
```

A drawn circle (a whole arc) is edited by its `points`: the application's centre grip sends [new centre, its point moved along, the same], a quadrant grip [centre, the grip's place, the same]; it stays whole.

The application: app/COMMANDS.md.
