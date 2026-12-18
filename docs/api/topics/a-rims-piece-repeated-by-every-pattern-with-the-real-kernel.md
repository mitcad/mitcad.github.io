# A rim's piece repeated by every pattern, with the real kernel

The rule of A rim's piece repeated on a copy's other pieces serves every pattern of features; its reported design covered Circular Pattern and Mirror only. The hole and its rounding are then repeated by:

- Rectangular Pattern along the rod's axis: the copy on the seam has the original's piece by its name, as before; a copy off the rod has no rim and keeps the warning `… is not repeated where the copies lack its edges (element 2)`;
- Pattern on Path turned along a circle about the axis (the copies' rims whole, rounded like the original's) and straight along a line parallel to the axis (by name);
- Pattern at Points along the axis (by name), and to a point where the hole's copy is a groove across the rod's top with no rim on its side: that target is left out with the existing warning (`… is not repeated where the copies lack its edges (element 2)`);
- Table Pattern by a table of turns about the axis (rims whole) and by a table of places along it (by name);
- Mirror about YZ with `edges_by_name` (the name-only path the import uses) and without it (the image's rim whole, rounded like the original's, the mirror image of the original's result), and with `edges_by_name` about a plane square to the axis (the image on the seam, by name).

Each case first runs with the hole alone in the pattern and checks that the copies' rims are cut as the case needs (missing, whole, the original's piece by name). With the rounding, no sharp rim edge is left on the original or on any copy that has a rim, and each copy's rounding has the original's area (relative 1e-3). A translation (Rectangular Pattern, Pattern at Points, a path without a turn, a table's place) moves a copy along a cylinder's straight seam, never off it, so a seam-cut rim's translated copies keep their pieces by name; whole copies come from turns.
