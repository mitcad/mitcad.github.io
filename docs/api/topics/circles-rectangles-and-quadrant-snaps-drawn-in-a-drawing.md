# Circles, rectangles and quadrant snaps drawn in a drawing

The Drawing tab's Circle and Rectangle (app/COMMANDS.md) draw outside the model as Line and Arc do (*Lines, arcs and texts outside the model*, commands-2.md; *Lines and arcs that follow their snaps, and Hatch*), on the sheet or in a view.

**A circle** is a whole arc: `add_drawing_annotation` `"type": "arc"` with `points` [centre, a point on it, the same point again] (an arc's end that lies the way its start does makes a whole turn, as before), its pen and `view` or `sheet`. In a view its `refs` give the centre's pick and the point's pick twice (start and end), or `null`; each follows the design as an arc's does, so a circle about a pattern's centre through one hole's centre follows the holes. The `drawing` query's entry of a whole arc has `"circle": true` (the application names it Circle). Edited with new `points`, a whole arc stays whole: it ends where it starts, wherever its given end lies. A broken reference of its point says "its point on the circle". Files as an arc's.

**A rectangle**: `add_drawing_annotation` `"type": "rectangle"` with `points` (two opposite corners on the sheet), the pen (`pen`, `width`, `pattern`) and `view` or `sheet`: four `line`s, ids from the next free on, around from the first corner (to the second's x, to the second, to the first's x, back to the first), its sides along the sheet's axes (in a turned view too: each corner is taken into the view's coordinates), each with the pen, in one undo step `Add rectangle <first id> to <drawing>`. The answer: `annotation` (the first line's id) and `annotations` (the four). In a view `refs` gives one pick or `null` per corner; a corner's pick goes to the two lines that meet there (the first line's `from_ref` and the last's `to_ref`; the second's `to_ref` and the third's `from_ref`), checked as a line's. Refused in words: corners on one line across or up the sheet ("a rectangle has a width and a height"), other than two points, `refs` other than two, `refs` on the sheet, and `at`, `text`, `height`, `angle` or `spacing`. Each line is then a line as any other: edited, restyled or deleted on its own.

**Quadrants.** `drawing_pick` with `"want": "snap"` takes `"quadrants": true` (Line's, Arc's, Circle's and Rectangle's clicks send it; Section View's and Break's, and a section's corner dragged, do not): the points of the circles and arcs the view sees end on along the view's x and y (their quadrants; an arc's where its sweep reaches them) are snap points too, as the dimensions' extreme points of circles (`extreme_candidates`), where no edge's end already lies. The answer's `pick` has `extreme` (a direction in the body's coordinates); kept as a point's reference it is found again on every draw at the circle's extreme point that way, so it follows the design. Without `quadrants` a snap is as before.

```json
{"query": "drawing_pick", "drawing": "D1", "view": 1, "at": [150.2, 153.4],
 "want": "snap", "quadrants": true}
{"cmd": "add_drawing_annotation", "drawing": "D1", "view": 1, "type": "arc",
 "points": [[150, 150], [160, 150], [160, 150]],
 "refs": [{"body": "F2.b0", "edge": "E{…|…}", "point": "center"},
          {"body": "F2.b0", "edge": "E{…|…}", "point": "center"},
          {"body": "F2.b0", "edge": "E{…|…}", "point": "center"}]}
{"cmd": "add_drawing_annotation", "drawing": "D1", "sheet": 0, "type": "rectangle",
 "points": [[40, 40], [80, 70]], "width": "thick", "pattern": "dashed"}
```
