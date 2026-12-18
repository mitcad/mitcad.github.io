# A projection's own point stays

`sketch.remove` of a curve takes its end and centre points that no other curve uses, except a point a projection made for itself rather than as a point of its own curves: a projected vertex or sketch point, or the point where the sketch's plane crosses an edge (`section` of an edge). Curves a later projection joined to that point (a body's or a face's section through it) take only their own points when they go; the point stays with its projection, reference geometry as before. Listed in `items` itself, the point goes as before.

The app's Intersect takes a pick back with such a `sketch.remove` (its section curves, without what the other picks reused): an edge's point picked before a body stays when the body's pick is taken back.
