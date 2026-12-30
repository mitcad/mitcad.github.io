# Ends touching a curve unattached

An end that touches another curve is no open end: the regions take the two as joined. Nothing need hold it there, though, and then a drag pulls it off. The `sketch` query's `touching_ends` lists each such end: `{"point": [x, y], "curve": "c8", "end": "p6", "touches": "c5"}`, where it is, the curve that ends there, its end point and the first of the curves it touches (`curve` itself when only its own other end is there). The Sketch Palette's **Open Ends** draws a hollow red circle round each and does not count them.

- **Which ends.** The ends of the sketch's own profile curves that are not in `open_ends`, from the same cuts and tolerances; no end is in both. Points, construction curves and closed curves have none, and neither has the outline projected when a sketch on a face was made. An own line that ends on that outline or on the face's edge touches it as any other curve.
- **What attaches an end** to a curve it meets: the curve has the same point (its end, a fit point); an active `coincident`, `midpoint`, `segment_coincident` or `segment_midpoint` holds the end on the curve, or on a point or a midpoint (`c5:mid`) of it, also through further points held together; or both ends are linked projections of one point of their source. One curve is enough: an end held on one of three curves that meet there is attached. An inactive constraint attaches nothing.
- **To attach one:** `{"cmd": "sketch.add_constraint", "sketch": "F1", "constraint": {"type": "coincident", "point": "p6", "entity": "c5"}}` with its `end` and `touches`.
- **Imports.** The curves of a DXF or an SVG drawing that end at one place come in with one shared point, so an inserted outline has none; a line that ends on the middle of another's has one.
- It changes no region and nothing in the sketch.

Example: two lines from one point, and an arc about it that ends on both with a `coincident` at one end only: `open_ends` has the lines' two far ends, `touching_ends` the arc's other end. With a `coincident` there too it is empty; `undo` brings the end back, and dragged off the line the end is in `open_ends` instead.
