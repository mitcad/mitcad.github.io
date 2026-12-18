# Curve on Face across several faces

GitHub mitcad/: a `curve_on_face` may run over several faces of one body that meet at edges (the flat top of a part and the rounded ends beside it), as one curve.

```json
{"type": "curve_on_face", "face": {"body": "F2.b0", "face": "F2:end(r{c1})"},
 "faces": [{"body": "F2.b0", "face": "F2:side(c1)"}],
 "points": [[30, 20, 20], [30, 5, 20], [30, 0, 10]]}
```

- `faces` (optional): the further faces after `face`, faces of the same body, each chosen once. Left out for a curve on one face, which reads, writes and is made exactly as before. `links`, the points' coordinates and their carrying through Copy, Move to Component, Save as Component, Reparent, Replace Component and Reorient Design go by the faces' one body, as for one face; the faces' names are carried as `face` is (Copy maps every reference of the definition).
- The kernel takes each point to the chosen face nearest to it (on a tie, the face of the point before) and to that face's nearest point. Points of one face in a row are a run; between two runs the curve crosses an edge the two faces share, where the edge comes nearest a provisional spline through all the points (chord-length spaced), between the run's last point and the next run's first (a point within 0.01 mm of that place is taken as the crossing). There the curve runs as that spline does: its direction and curvature are laid into the faces' tangent planes (the two faces' views averaged, carried over the edge as the faces would unfold about it).
- At each crossing the pieces have one place, one direction and the same curvature along the faces (the geodesic curvature); across the faces each bends as its own face does, so on faces that meet smoothly and bend alike (coplanar faces) the curve is smooth to curvature, and over a sharp edge it folds, keeping its direction's part along the edge.
- Refusals in words: `the faces of a curve on several faces must all be faces of one body: …`, `a face of the curve on several faces is chosen twice: …` (the definition's check); at evaluation, with the faces painted, `the faces of a curve on faces must meet at edges: pick faces that join one another, each sharing an edge with another of them`, `two points of the curve, one after the other, lie on faces that do not meet at an edge: add a point on each face the curve crosses between them`, and the one face's refusals (a curve that leaves the face between its points, held ends off the face).
