# A section limited to its line

A section view cuts the whole plane through its line by default: what lies on the normal's side goes across the whole part, however short the line drawn on the parent. Its mark on the parent now shows that extent: the chain line runs across the whole parent view (beyond its box by 6 mm at each end), not along the two clicks.

`add_drawing_view` of a `section` takes `bounded` (false): limited to its line. Then only what lies on the normal's side **and** within the line's stretch goes (the prism of that stretch of the plane along the normal, as deep as the part), and only that stretch of the plane is cut and hatched; the rest of the part stays whole and is drawn as seen. A flange cut along a radius from beyond its rim to near its middle shows the upper profile hatched and the lower half seen from outside, its holes hidden. The mark on the parent runs along the line as drawn. `edit_drawing_view` takes `bounded` (true or false) for a section that has its line on a parent (`view 3 has no line on a parent view to limit its section to` otherwise); any other view refuses it (`view 1 has no section line`). The `drawing` query gives a section's `bounded`.

The projection cache keys on the bound, so a change of `bounded` projects again.

File: the view's `kind` has `"bounded": true`; left out when false. A drawing saved before it has no `bounded`: its sections stay of the whole plane, their geometry as before; only their marks now run across the parent. A section without a parent (an export's) cannot be limited.

UI: Section View's option **Only Along the Line** (off), and the same check box in a section view's panel.
