# Curve features

A curve feature makes one 3D curve and no body: `intersection_curve`, `helix_curve`, `equation_curve`, `curve_on_face`, `offset_curve`, `composite_curve`, `curve_through_points`, `isoparametric_curve` and [`silhouette_curve`](../topics/trim-extend-break-and-offset-in-a-3d-sketch.md#silhouette_curve) here, and `blend_curve`, `reference_edges`, a cosmetic weld and a `move` of curves elsewhere. What they share:

- Every type named above, `blend_curve` and `reference_edges` included, has `"curve_feature": true` in the `timeline` query's entry ([Queries](../topics/queries.md)); the application follows that mark, so these are the features it files under Construction, picks in the view and lets curve inputs take. A cosmetic weld and a Move of curves make curves for the model's inputs but are not marked.
- Trim and Split Face take the curve as their tool where it lies on the surface ([trim_surface](../topics/feature-definitions.md#trim_surface), [split_face](../topics/feature-definitions.md#split_face)).
- The curve is the feature's curve, its pieces named `F5:curve1`, `F5:curve2`, ... in order along it, run after run when it is in several ([Curves in several runs](../topics/curves-in-several-runs.md)).
- It is a [path](../topics/references-to-geometry.md#paths) as `{"feature": "F5"}` (Sweep and Surface Sweep paths and guide rails, Pipe, Loft and Surface Loft rails and centre line, Pattern on Path, construction planes and points along a path), each consumer with its own checks; Project and Intersect take it in a later sketch; a 3D sketch takes it as a [linked source](../topics/3d-sketch-commands.md#linked-references-of-3d-sketches).
- It has a light bulb as construction geometry has (`set_feature_visible`; View › Show's construction hides it too), the Browser files it in the Construction folder, and the [`feature_curves` query](../topics/queries.md#feature_curves) lists it; the view draws it as the construction geometry's lines, and a click picks the feature, which path inputs take ("Intersection Curve").
- Its results are not kept in the result store: the curve is made again.
- The `preview` of a curve feature (added or edited) adds its `curve`: `{"points": [[x, y, z], …]}` (and `polylines` when its pieces make more than one run), the polyline the `feature_curves` query gives the finished curve, in its component's coordinates. A preview that fails (`status` `error`, e.g. curves that do not cross) and the previews of other features have none.

## Drawn curves follow their shape

The polylines the `feature_curves` query and a preview's `curve` give for a curve feature (`curve_polyline`) are cut by each piece's shape, as the view cuts the lines of bodies: no step turns by more than 4 degrees or leaves the curve by more than 0.001 mm. A line is its two ends; a circle, an ellipse (by its sharpest end) and a helix (by how steeply it rises) are cut in even steps; a B-spline (a tapered helix, the crossing of two faces) in even steps over each knot span, as many as that span is found to turn and bend.

A curve that would take more than 8 192 points is cut with a deviation four times as large, up to six times, and then its steps are thinned evenly to that bound: a helix of radius 10 keeps the 0.001 mm up to about 20 turns and the 4 degrees up to about 90, and one of any number of turns is drawn in at most 8 192 points. Only the drawing is cut so: the curve itself, which a Sweep or Pipe along it takes as its path, keeps its exact pieces. The Small circles preference (body meshes) does not apply to these curves.

## Path features far from the origin

- Within 10 m of the origin, ends that meet within 1e-6 of their largest coordinate join, so an imported body's edges or an imported sketch's curves whose ends meet only within that share make one path; 215 km away it is 0.01 mm, and pieces 0.05 mm apart there are not joined, while each 10 mm line keeps its two ends apart.
