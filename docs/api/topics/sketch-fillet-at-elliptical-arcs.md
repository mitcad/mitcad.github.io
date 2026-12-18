# Sketch Fillet at elliptical arcs

`sketch.fillet` rounds a corner where an elliptical arc ends together with a line (and with a circular arc, a conic or another elliptical arc), with the corner selection of Fillets at corners of arcs: `a` and `b` ending together at one point, `curves` (every point where two of them end), `points` (each corner on its own). An ellipse trimmed by a line leaves the chord and the arc over it ending together at both corners: either corner point rounds that corner alone, both points or both curves in `curves` round both, and the two curves as `a` and `b` are refused (`… pick the corner point to round`).

The fillet is the circle of the radius tangent to both curves on the side where they bound the corner, found on the exact offset of the ellipse (as for conics). The elliptical arc keeps its centre point, major point and minor radius (and their constraints and dimensions) and now ends at the point where the fillet touches it; the fillet arc and the elliptical arc share that end, held `tangent` there (the constraint's `at` is the join). The sharp corner stays as a point on the ellipse and on the other curve, as for circular arcs. The solver holds a line or a circular arc tangent to an elliptical arc at an end they share: the line along the ellipse's tangent at the end's parameter, the circular arc's radius to the join across it (core/solver/README.md); a circular arc elsewhere on it is held as in Tangent between an ellipse and a circle or arc, and a line elsewhere is still refused (`an elliptical arc is tangent only to a circle, an arc, or a line or spline that ends at one of its ends`).

Before anything changes, every corner must have a fillet that touches both curves ahead of the corner, inside the elliptical arc no rounder than the ellipse there (a radius above the ellipse's radius of curvature where the circle would touch it from inside has no fillet), and the corners on each curve must leave some of it (along an elliptical arc, its length in mm); otherwise the refusal names the curve and the largest radius that fits, as for circular arcs, and the sketch stays as it was. Circles, ellipses and splines are still refused.

```json
{"cmd": "sketch.fillet", "sketch": "F1", "points": ["p4"], "radius": 2}
{"cmd": "sketch.fillet", "sketch": "F1", "points": ["p3", "p4"], "radius": 2}
```
