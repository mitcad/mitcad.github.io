# Projected edges stored as splines

A body may store an edge that is a circle, an arc or a straight line as a B-spline: a sheet that a later sheet feature builds again from its regions stores the rims of its holes and its straight sides so. A sketch takes such an edge as what it is:

- `sketch.project` of an edge, a face or an open edge gives a `circle`, an `arc` (with the edge's own ends) or a `line` for an edge that runs on one within 1e-6 mm, whatever the body stores, as the `edges` query with `geometry` reads it. `plane_geometry` lists it with that `kind`.
- A linked projection follows it so: a hole's projected rim stays the same `circle`, with its dimensions and constraints, when a Sheet Cut put before the sketch builds the sheet again, and when Update Link takes a plate with one.
- A projection saved with a `spline` for such an edge keeps it: the spline follows the edge as the body stores it, with no warning, and what is constrained to it stays. In one projection each entity follows the form it has. Projecting the edge anew gives the circle.
- As they are stored come the edges of an import's projection with `chain` (joined into one spline) or `part` (fractions of the stored curve), section curves, another sketch's curves, a curve feature's curve and a 3D sketch's reference curves. Paths, rails and other features that take edges are unchanged.

An edge of the sketch's own face that a curve of the sketch lies on in this way is one profile boundary with it.
