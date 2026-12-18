# A network meeting faces along its outer curves

A `boundary_surface` network (`u`, and `v` when given) may meet faces along its outer curves (GitHub mitcad/a strip of two Blend Curves bridging two solid lugs, tangent to each lug where it leaves it). The first and the last curve of `u`, and of `v` when there are crossing curves, take a `continuity`, `g1` (tangent) or `g2` (tangent, and curved as the face across the curve):

```json
{"type": "boundary_surface",
 "u": [{"feature": "F5"}, {"feature": "F6"}],
 "v": [{"body": "F2.b0", "edges": ["E{F2:top|F2:side(c3)}"], "face": "F2:top", "continuity": "g1"},
       {"body": "F4.b0", "openings": [{"opening": {"faces": ["F4:side(c1)"]}, "at": [[90, 10, 10]]}], "continuity": "g2"}]}
{"type": "boundary_surface",
 "u": [{"sketch": "F1", "curves": ["c1"], "continuity": "g1", "to_face": {"body": "F3.b0", "face": "F3:side(c2)"}},
       {"feature": "F7"}],
 "v": [{"feature": "F8"}, {"feature": "F9"}]}
```

- A chain of edges meets the face beside it: its edges' one face (an open edge of a surface body), or `face` where an edge lies between two (a solid's edge).
- Sketch curves and a curve feature's curve meet the face `to_face` names: `body` (a solid or a surface body, of the feature's component) and `face`, a face that runs along the curve (within 0.01 mm, and within the face's bounds). The feature refers to that body.
- An inner curve has no continuity and no face: the surface runs through it on both sides (refused in words). A point has none either. `g0` (the default, left out) is through the curve only, as before; a network without continuity is made as before.
- G3 is not offered: continuity in MitCad is G0 to G2 everywhere.

How the surface is made ("A network meeting faces along its outer curves"): the surface through the curves (Coons, Gordon, or the loft without `v`) as before, made polynomial where it is rational (approximated within 1e-5 mm), then corrected side by side. At stations along each side that meets a face (about one a millimetre, 16 to 200), the slope across the side loses its part along the face's normal (G1), and with `g2` the bending across is made the face's normal curvature in that direction. The corrections, interpolated along the side, are carried across the surface by quintic Hermite bases that are 0 with their first two derivatives at the next curve of the side's way and beyond, as an exact B-spline added to the surface: the surface still runs through every curve and is as smooth across the next curve as it was. Refused in words (the place painted, the curve and the numbers in the detail): a face that does not run along its curve; a crossing curve that does not leave the face as the continuity asks where it starts on the side (a G1 side needs the crossing curves tangent to the face there, a G2 side also curved as the face across, as a Blend Curve with Curvature ends leaving a straight edge is), which the correction would move off itself by more than 0.001 mm; a side left more than 0.001 rad off its face's tangent plane, or (G2) curved across otherwise than the face by more than 2 % (as Continuity Analysis's default).

In the application: Boundary Surface's Type Network has an **Own Continuity** list, a row for each outer curve that meets a face ("Boundary Surface: a network meeting faces").
