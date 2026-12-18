# Curve on Face: held ends

```json
{"type": "curve_on_face", "face": {"body": "F2.b0", "face": "F2:end(...)"},
 "points": [[20, 10, 20], [35, 30, 20], [50, 30, 20]],
 "start": {"condition": "tangent", "curve": {"feature": "F3"}},
 "end": {"condition": "coincident", "point": {"sketch": "F4", "point": "p1"}}}
```

- `condition`: `free` (the default: the fit alone), `coincident` (G0: the end at what it meets), `tangent` (G1: also on along the other curve's direction there) or `curvature` (G2: also with its curvature there), as Blend Curve names them.
- `curve`: what the end meets, a path as an Offset Curve's source (sketch curves, edges of a body, a curve feature's `{"feature": "F3"}`, a 3D sketch's `{"spatial_sketch", "curves"}`), at one of its ends: `end` (`start` or `end`, along the path's own direction), left out the one nearer the curve's own end point (its first point for `start`, its last for `end`).
- `point`: Coincident only, instead of `curve`: a point reference (a sketch or 3D sketch point, a vertex, a construction point).
- `flip`: Tangent and Curvature, the other way along the direction.

Refused by the definition's check, in words: a free end with a curve, a point, `end` or `flip`; a coincident end with neither or both of `curve` and `point`, or with `flip`; a tangent or curvature end without `curve` or with `point`; `end` without `curve`. The ends' curves and points are the feature's references; they are read in the feature's own component, or in another one by the feature's links ("Curve on Face: ends at other components' curves").

At each recompute what an end meets is read again (the curve follows it), and the end's fit point (still stored, the hint for the nearer end) is replaced by its place: the other curve's end, or the point.

- A held end's place must lie within 0.01 mm of the face (the import's geometric tolerance); else `the curve's start is held at a point off the face: …` (or end), with the face and the place painted.
- Tangent: the direction (the other curve's outward direction at its end leaving the start; taken back arriving at the end; flipped with `flip`) is carried into the face's tangent plane and taken as the first derivative of unit length (the parameters are chord-length spaced); within half a degree of the face's normal it is refused: `the direction the curve's start takes stands square to the face: …`.
- Curvature: also the second derivative whose part in the tangent plane across the direction is the other curve's curvature vector's (the geodesic curvature); the part along the normal is the face's own bend in that direction, as on any curve on it, so on the same face the whole curvature vectors meet.
- Held at points only, the fit is the free curve's.
- The rest is refused as before: a curve that leaves the face between its points, two points at one place.
