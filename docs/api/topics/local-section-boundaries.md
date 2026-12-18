# Local section boundaries

A local section's boundary (see "Local sections of drawing views") is drawn on its view as a **thin continuous line** along it (ISO 128's continuous narrow line for a local section's limit), over the view and never hidden, with the view's other lines: on the sheet, in its details (cut by their circles), in print and in every export. It runs exactly where the cut runs, so the hatching meets it.

`add_local_section` (and each entry of `local_sections`) also takes:

- `shape`: how the boundary runs between its corners. `straight` (the default; files without `shape` are straight): from corner to corner, as before. `freehand`: a thin freehand line through the corners, each side in half waves of about a twenty-fourth of the boundary's length, to either side of the straight side in turn, their heights a tenth of their length in an uneven rhythm, leaving and reaching each corner along the straight side; it scales and turns with the view. `spline`: a smooth closed curve through the corners (the centripetal Catmull-Rom spline, one cubic Bézier curve from each corner to the next).
- `sketch_at: [x, y]`: a sheet point on a line or arc drawn in the view (`add_drawing_annotation` `type` `line` or `arc` with `view`), within 3 mm of paper: the boundary is the closed loop of the view's drawn lines and arcs through the nearest one whose ends lie within 0.5 mm of paper of each other (drawn lines' ends meet only as near as they were clicked), made to meet exactly by moving a line's end to the other's (two arcs must meet within 0.00001 mm), or a whole circle alone. The lines stay drawn as they are. No `boundary` with it.

Shading, picks and the overlap test use the points along them.

The `drawing` query and files list a local section's `shape` (left out when straight) and a sketched one's `sides` (each `{"line": {"from", "to"}}`, `{"arc": {"center", "radius", "start", "sweep"}}` with a signed sweep, or `{"bezier": [p0, p1, p2, p3]}`) in place of its `boundary`. Turning the view on the sheet turns its sides with it.

The panel: app/COMMANDS.md.
