# Where two edges a view draws cross, as a dimension's point

**The pick.** A pick's `crossing` names the second edge beside the pick's own (the first), which is picked whole (its `edge`, no `face`, `point`, `on_face`, `on_cut`, `drawn`, `side`, `outline`, `extreme` or `bend`):

```json
{"body": "F25.b0", "occurrence": "O1/O13", "edge": "E{…}",
 "crossing": {"body": "F28.b0", "occurrence": "O1", "edge": "E{…}", "sense": -1}}
```

- `body`, `occurrence` and `edge`: the second edge, of the same body or another the view shows.
- `sense`: which way the second edge crosses the first there, each followed from its start as the view sees it (a circle or an arc counter-clockwise): `1` from the first's right to its left, `-1` from its left to its right, `0` where it only touches the first (a straight edge on a circle's tangent, two circles side by side).
- `index` (optional, 0 when left out): which of the points of that sense, in order along the first edge from its start.

The two crossings of a straight edge and a circle, or of two circles, have opposite senses, so a pick names one of them; when the picked one is gone (the edges moved apart, one shortened short of it) the pick is broken in words (`the two edges no longer cross where it was picked`, `… no longer touch …`), and never taken for the other. Refused: a crossing with a point or another field of its first edge (`where two edges cross is picked by the two edges alone`), one edge twice (`… picked by two different edges`), a sense other than 1, -1 and 0.

**Where it is.** Each edge as the view draws it: a straight edge as its line, a circle or an arc seen end on as itself and seen from the side as its line across, over the extent the view shows of it (a section's what lies behind its plane, a detail's what lies in its circle). A circle seen at a slant (drawn as an ellipse) and a free-form edge take none (`… seen at a slant is drawn as an ellipse …`, `only straight edges, circles and arcs are measured to where they cross`). Lines that run along each other (parallel, overlapping, one circle on another) meet at no point of their own. The point is found again on every draw from both edges, so a dimension on it follows the model: an edge moved, a circle's radius changed. In the model it stands on the first edge (between a straight edge's ends, so an aligned dimension on a pictorial view has its depth).

**Which dimensions.** Linear dimensions (horizontal, vertical, aligned; the Dimension tool's Auto, a baseline and a chain) and ordinate dimensions take it as a point. Every other annotation refuses it (`where two edges cross is a point a linear or an ordinate dimension measures from`). The export writes the dimension as the sheet draws it.

**Offered by a held press only.** `drawing_pick` with `choices` (the pick list) lists each crossing within 2 mm of paper of the press (3 mm for a `want` `point`, an ordinate's), for the Auto (no `type`), `linear` and `ordinate`: of the edges picked whole within that reach, two at a time, where both are drawn as visible lines beside it (a step of 0.5 mm of paper along each), the view sees the point (not in a break's band, inside a detail's circle), and no edge ends there (a corner stays the corner it is). A plain click and the hover pick as before. Its answer: `seen` `point`, `pick` as above, `items` the two edges' marks (a `line`, a `circle` or an `arc`) before the point's, and `intersection`: `{"first": "edge" | "circle", "second": "edge" | "circle", "one_body": bool, "second_name": "Body5"}` (what each edge is, whether both are of one body in one occurrence, and the second's body as the view shows it).

A drawing copied with its component, or whose occurrences move, renames the second edge's body, occurrence and edge as it does the pick's own.
