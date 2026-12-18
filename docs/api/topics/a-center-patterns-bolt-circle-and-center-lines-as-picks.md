# A center pattern's bolt circle and center lines as picks

A flange's hole pattern is dimensioned the way it is made: the bolt circle's diameter and the angle between the holes' centre lines.

**Picks of what a view draws.** A pick may stand for a centre line or a centre pattern's circle that the view draws, with `drawn` beside its body and edge or face (which name the circle it is drawn for, picked whole: no `point`, `on_face` or `on_cut`):

- `{"kind": "pattern_circle", "pattern": 3}`: the circle through the centres of the circles of the `center_pattern` annotation 3 of the same view (an arc over them where it draws one), seen end on; the pick one of its circles.
- `{"kind": "pattern_line", "pattern": 3}`: that pattern's radial line through the pick's circle, from the pattern's centre out past the circle's rim.
- `{"kind": "center_mark", "arm": "right"}` (`up`, `left`, `down`): one line of the centre mark of the pick's circle, from its centre toward that side of the sheet, past its rim (an automatic mark or a `center_mark` annotation's).
- `{"kind": "centerline", "centerline": 4}`: the line the `centerline` annotation 4 of the same view draws (its axis, halfway between its edges, or through its two centres, run on past them); the pick its first.

Each is found again on every draw from the circles and the annotation that draws it, so it follows the model as the pattern or the line does; the annotation drawing it gone (deleted) makes it broken: `the center pattern it is drawn by is gone`, `the centreline it is drawn by is gone`. A centre mark, a centreline, a centre pattern, an edge extension, a table and a balloon take no such pick (`a centerline is of the model's edges and faces, not of a center line or a center pattern's circle`); dimensions, notes, datum labels, frames and finish symbols do.

**Clicks.** `drawing_pick` and a command's picks given as sheet points:

- With no `type` (the Dimension tool's Auto, `want` `dimension`), and with `type` `radius` or `diameter` (`want` `round`), a click within 3 mm of paper of a centre pattern's circle or arc picks it, unless a model edge or face is as near (a point within 2 mm still comes first for Auto). `drawing_pick` answers `"seen": "circle"`, `"pattern_circle": true`, its circle or arc in `items`.
- With `type` `angle` (`want` `straight`), a click within 3 mm of a centre line the view draws (a centre mark's line, a pattern's radial line where it is drawn, a centreline) picks that line, unless a straight edge is as near. `drawing_pick` answers `"seen": "line"`, `"center_line": true`, the drawn line first in `items`. An edge extension (`want` `line`) and a centre mark or pattern (`want` `circle`) pick model edges only, as before.
- With Auto, a click on a centre mark's line or a pattern's radial line picks the circle's centre, as for a corner to a centre line.

**Dimensions.** A centre pattern's circle alone makes a `diameter` (Auto too, on an arc as well): its value the circle's diameter, its words by default `Ø60 B.C.` (`format.after` `B.C.`, set when no `format` is given; edited as any dimension's, e.g. `{"after": "PCD"}`). An `angle` takes two centre lines, or a centre line and a straight edge: the arc about where their lines cross, as for two edges; two radial lines of a pattern meet at its centre. One centre line alone measures nothing (`a center line alone measures nothing: ...`).

A centre pattern draws radial lines through its circles, not their centre marks: a click on a line through a pattern's circle that the pattern does not draw picks nothing there.
