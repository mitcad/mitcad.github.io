# Join tolerance of imported designs

A design the `.f3d` import made (`import_f3d`) has a join tolerance: the import's geometric tolerance (`geometric_tolerance`, default 0.01 mm). The bodies it keeps match the file's within that tolerance, so a tool the file joins to a body can miss the replay's body by a few micrometres, touch it only along an edge, or meet it on a face so nearly coincident that the exact join's result is invalid. With a join tolerance, the joins of the features that apply a tool (extrusions, revolutions, sweeps, lofts, base features, primitives and patterns) are widened only where the exact join fails:

- a tool that touches no target joins the targets within the tolerance;
- a tool solid the exact join leaves on its own beside a target within the tolerance is merged with it;
- a join whose result is invalid is tried again;
- a join that leaves more edges shorter than 1e-5 mm than its operands had (two vertices a micrometre apart kept apart, as where a sketch's tangent point is found a micrometre along a wall) is tried again until it leaves no more;
- a join where a face of the tool touches a face of a target along a line (a plane and a cylinder whose axis runs parallel to it, or two cylinders with parallel axes), the two more than their tolerances but no more than the join tolerance apart or overlapping there, is tried again with a fuzzy value from that gap on and taken where it has fewer faces: the exact join keeps the band between two section lines as faces of their own (a sweep's end cap on a plane tangent to a rod whose top lay 5.9 µm above the plane kept a strip of the cap 0.0195 mm wide).

Each takes the smallest fuzzy value that works (1e-5 mm, then 3 and 10 times each power of ten up to the tolerance). A join that works exactly is the exact one, and tools farther away stay apart. The design file keeps it as `"join_tolerance"` (mm; left out without one), so a saved import recomputes the same; a design made in MitCad has none and its joins are exact.
