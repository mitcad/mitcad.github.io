# Curves in several runs

Surfaces often cross in more than one place: a tube through a tube, a plane lengthwise through a tube, a circle projected through both sides of a tube. An [`intersection_curve`](../topics/feature-definitions.md#intersection_curve) (two sketches, faces and bodies, a plane's section) and a Projected Curve keep every run of such a crossing as the feature's one curve.

- **Order.** The runs come by how far each one's nearer end lies from the point a curve in one run starts by (where the first chain starts, for faces, bodies and planes the component's origin), the nearest first, and each runs from that end. A closed run stays as the kernel gives it and counts by the point it starts at. Of runs as far (within 0.001 mm) the one farther along X comes first, then along Y, then along Z. The pieces' names go on across the runs (`F5:curve1` … `F5:curveN`). A curve in one run is what it always was.
- **`keep`** (optional, `[x, y, z]`, mm in the component's coordinates) keeps only the run nearest the point, its names from `F5:curve1` on. It is asked again whenever the curve is made, and does nothing to a curve in one run. Reorient Design turns it with the design. A crossing that branches is refused with it too.

```json
{"type": "intersection_curve", "first": {"geometry": [{"body": "F2.b0"}]},
 "second": {"geometry": [{"body": "F4.b0"}]}, "keep": [20, 0, 8]}
```

- **Drawn apart.** The `feature_curves` query and a preview's `curve` give a polyline for each run in `polylines`.
- **What takes every run:** a sketch's Project and Intersect, Trim and Split Face (each run cuts), Surface Extrude and Surface Revolve, a Move of the curve.
- **What refuses them.** Sweep and Pipe paths, guide rails and auxiliary curves, a loft's centre line, rails and curve sections, Pattern on Path, construction planes and points along a path, a router's path, Rib and Web need one continuous curve and fail in words: `the curve is in 2 separate runs, and one continuous curve is needed here: pick a curve in one run, or keep one run of an Intersection Curve or a Projected Curve with its Keep Point`; the agents' text names the feature (`the curve of IntersectionCurve1 is in 2 separate runs, not one continuous curve: …`). A Boundary Surface and a Composite Curve refuse them in their own words. The same holds for every curve feature whose pieces lie apart: an Isoparametric Curve's several curves, a Move of several curves.
- **Ends.** A Blend Curve and a Curve on Face's held end read the start of the first run and the end of the last.
