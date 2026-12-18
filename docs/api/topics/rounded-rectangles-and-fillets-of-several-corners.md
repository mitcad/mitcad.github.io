# Rounded rectangles and fillets of several corners

`sketch.rectangle` with `radius` (a value: a number or an expression) makes the rectangle of its `mode` and rounds its four corners: four tangent arcs (`made`: the four lines, then the four arcs), the first with a radius dimension (comment `fillet radius`) and the other three Equal to it, so the one parameter drives all four. A radius of half the shorter side or more is refused (`the corner radius 10 mm must be less than half the shorter side (10 mm)`), and nothing is added.

`sketch.fillet` rounds several corners at once with `curves` and/or `points` in place of `a` and `b` (giving both forms is refused):

- `curves` (lines): every corner where two of them end at one point. Construction lines count only among construction lines, so a rectangle's construction diagonal does not spoil its corners; a point where three or more lines of one kind end is refused; two lines in line make no corner. Two lines without a shared end are the corner where they meet, as with `a` and `b`.
- `points`: each a point where exactly two lines of one kind end (the drawn ones, else the construction ones); any other point is refused (`p9 is not the corner of two lines or arcs (no curve ends there)`).

Each corner is filleted as with `a` and `b` (the corner stays as a point on both lines, a length dimension of a line becomes the distance from its other end to the corner); one radius dimension on the first arc and Equal from it to each other arc. Before anything changes, the corners on each line must leave some of it: otherwise the refusal names the line and the largest radius that fits (`the fillet radius 12 mm does not fit on c2: its corners take 24 mm of its 20 mm, the radius must be less than 10 mm`). One command: one undo step, `Fillet in <sketch>`. Circular arcs count as lines do, see [Fillets at corners of arcs](../topics/fillets-at-corners-of-arcs.md); any other curve is refused.

```json
{"cmd": "sketch.rectangle", "sketch": "F1", "mode": "two_point",
 "a": [0, 0], "b": [40, 20], "radius": 5}
{"cmd": "sketch.fillet", "sketch": "F1", "curves": ["c1", "c2", "c3", "c4"], "radius": 5}
{"cmd": "sketch.fillet", "sketch": "F1", "points": ["p5", "p7"], "radius": "r1"}
```

The application's 2-Point and Center Rounded Rectangle and Sketch Fillet's Curves or Corners send these.
