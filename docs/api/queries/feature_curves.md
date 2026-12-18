# `feature_curves`

Lists the curves of the Intersection Curve features before the timeline marker, as polylines.

A query of [Intersection Curve](../topics/intersection-curve.md). Asked as `{"query": "feature_curves", …}`.

## Fields

The reference's text below describes its fields.

## Example

The reference has no example of it.

## Refusals and errors

- **Refusals** say why: the two chains of one sketch (`both chains are curves of Sketch1`); sketches in parallel planes (`Sketch1 and Sketch2 lie in parallel planes: curves swept along the same normal cross in no curve`); no crossing (`the curves do not cross`); a result that branches (`the curve branches at (x, y, z)`, each point where more than two pieces meet); a result in pieces apart (`the curves cross in 2 separate stretches (from (…) to (…); a closed loop through (…))`).
- The curve is in its component's coordinates, as sketches and construction geometry are: a feature of another component that names it without a link is refused (`… is in Motor; a feature of Frame cannot use it`).
- A preview that fails (`status` `error`, e.g. curves that do not cross) and the previews of other features have none.

## In the reference

**The feature.** `intersection_curve` makes the 3D curve whose views along two sketches' normals are curves of those sketches: each chain is swept along its own sketch's normal, through the other chain's extent, and the curve is where the two surfaces cross.

```json
{"type": "intersection_curve",
 "first": {"sketch": "F1", "curves": ["c1"], "chain": true},
 "second": {"sketch": "F2", "curves": ["c1"]}}
```

- `first`, `second`: curves of one sketch each, in the form of a sweep's path (`{"sketch", "curves", "chain"}`, Paths); each must be a chain that does not branch. The two are curves of different sketches.
- The curve follows both sketches: an edit, a dimension or a parameter of either evaluates it again, and the features that take it with it.
- It makes no body. It has a light bulb as construction geometry has (`set_feature_visible`; View › Show's construction hides it too), and its results are not kept in the result store.

**Refusals** say why: the two chains of one sketch (`both chains are curves of Sketch1`); sketches in parallel planes (`Sketch1 and Sketch2 lie in parallel planes: curves swept along the same normal cross in no curve`); no crossing (`the curves do not cross`); a result that branches (`the curve branches at (x, y, z)`, each point where more than two pieces meet); a result in pieces apart (`the curves cross in 2 separate stretches (from (…) to (…); a closed loop through (…))`).

**As a path.** `{"feature": "F5"}` is a path wherever one is taken: a sweep's path and guide rails, a pipe's path, a loft's centre line and rails, a path pattern's path (copies moved along it, and with `along_path` turned as its tangent turns), and the path of a construction plane or point along a path. The feature it names must be an Intersection Curve before the feature, in the same component. A path pattern and the construction along a path measure it along its length (`CurveChain`): along its exact pieces, each piece's speed integrated (Gauss-Legendre between samples, within a B-spline's knot spans) and a length's parameter found by Newton's method on the same integral, so a point at a length or a fraction lies on the curve at that length to rounding (within 1e-6 mm on a curve of 1 m, where chords were some 2e-8 of the length off).

**Ribs and webs** grow from it when it lies in one plane: `"curves": {"feature": "F5"}` (rib, web).

**In another component**. The curve is in its component's coordinates, as sketches and construction geometry are: a feature of another component that names it without a link is refused (`… is in Motor; a feature of Frame cannot use it`). A construction plane, axis or point takes it through its `datum_links` (`{"F5": {"source": "O1", "target": "O2"}}`), and a sketch's projection through the occurrence that shows it (`sketch.project` with `occurrence`, and `context`): the curve is moved into the feature's coordinates by the placements at its point of the timeline and follows when the occurrences move.

**Projected into a sketch.** `sketch.project` with `"source": {"feature": "F5"}` projects the curve along the sketch's normal, its ends with it; with `"section": true` the points where the sketch's plane crosses it instead. Linked (the default for Project and Intersect), the projection records the source `{"feature": "F5"}` and follows the curve; the Intersection Curve comes before the sketch, in its component, or in another one through `occurrence` (and `context`) as another component's sketch geometry is (the projection records the `link`). It takes no `body`. The sketch's Project and Intersect pick it in the view, on its Browser row or on the timeline ("Intersection Curve").

**Drawn.** The `feature_curves` query lists the curves of the Intersection Curves before the marker: `[{"uid", "name", "points"}]`, each curve one polyline in its component's coordinates (a line's ends, other pieces cut by how they turn and bend, at most 8 192 points a curve: "Drawn curves follow their shape"). The view draws them as the construction geometry's lines; a click picks the feature, which path inputs take ("Intersection Curve").

**Previewed**. The `preview` of an Intersection Curve (added or edited) adds its `curve`: `{"points": [[x, y, z], …]}`, the polyline the `feature_curves` query gives the finished curve, in its component's coordinates. A preview that fails (`status` `error`, e.g. curves that do not cross) and the previews of other features have none.

## Also described in

- [Projected Curve: sketch curves projected onto faces](../topics/projected-curve-sketch-curves-projected-onto-faces.md)
- [Blend Curve between sketch curve ends](../topics/blend-curve-between-sketch-curve-ends.md)
- [Reference Faces and Reference Edges](../topics/reference-faces-and-reference-edges.md)
- [Coordinate System to Coordinate System; moved feature curves](../topics/coordinate-system-to-coordinate-system-moved-feature-curves.md)
- [Drawn curves follow their shape](../topics/drawn-curves-follow-their-shape.md)
- [3D Equation Curve](../topics/3d-equation-curve.md)
- [Curves on faces, offset curves and plane sections](../topics/curves-on-faces-offset-curves-and-plane-sections.md)
- [Composite Curve](../topics/composite-curve.md)
- [Curve Through Points](../topics/curve-through-points.md)
- [Curve tools: Helix Curve, Intersection Curve of faces and bodies, Surface Helix](../topics/curve-tools-helix-curve-intersection-curve-of-faces-and-bodies-surface-helix.md)
- [Isoparametric Curve](../topics/isoparametric-curve.md)
- [Weld](../topics/weld.md)
