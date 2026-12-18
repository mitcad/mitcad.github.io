# `sketch3d`

Gives a 3D sketch: its support, frame, points and curves, and on request a path through its curves.

A query of [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md). Asked as `{"query": "sketch3d", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  |  |
| `path` |  |  |  | no | (optional: {`curves`, `chain`, `reversed`}) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "path": {
    "chain": false,
    "curves": [
      "c6",
      "c3"
    ],
    "reversed": false
  },
  "query": "sketch3d",
  "uid": "F3"
}
```

## Result

`uid`, `name`, `type` (`spatial_sketch`), `support`, `frame` {`origin`, `x_axis`, `y_axis`, `normal`} (null when the support was not found), `points` [{`id`, `at` (local, solved), `position` (component), `determined`, `on_sketch_plane`}], `curves` (as in the definition, with `plane_bound`, `determined` and `geometry`: a line's `start`, `end`, `length`; an arc's or circle's `normal`, `radius` and an arc's `sweep` and `length`; a spline's `degree`, `knots`, `weights`, `control_points`, and an open fit-point spline's `end_tangents` [start, end] (C'(t), where its tangent handles are); a reference curve's, as found from its source before the solve, also when it failed: `kind` `line` (`start`, `end`), `conic` (`center`, `normal`, `x_axis`, `major`, `minor`, `start`, `end`, `closed`), `bspline` (`degree`, `poles`, `weights`, `knots`) or `helix` (`center`, `axis`, `x_axis`, `radius`, `pitch`, `start`, `end`), local coordinates), `constraints` (as in the definition, with `in_plane`, a tangency's solved `sense`, an attachment's `target` as found before the solve, `redundant`), `dimensions` (as in the definition with `value` the parameter's name, `driven`, `expression`, `measured`, `in_plane`, `redundant`), `references` (the linked reference records, see "Linked references" below), `chains` (the chains chain selection finds, see "Pipe and Sweep along 3D sketch curves" below), `evaluated`, `status` {`dof`, `fully_constrained`, `determined` {`points`, `lines`, `curves`}, `redundant`, `measured` {`k3`: value}} (null when it did not solve), `failure` (when it failed), `warnings`, `texts` (a converted sketch's), `plane_curves` (its curves in its sketch plane, when it solved: see "Curves of 3D sketches that grow walls and surfaces" below), `route` (with `path`: see "Routes in the query" below)

## Refusals and errors

- It is a feature type of its own, `spatial_sketch`, with its own commands (`sketch3d.*`) and query (`sketch3d`): the planar `sketch.*` commands and the `sketch` query keep their meaning and refuse a 3D sketch (`3DSketch1 (F2) is a 3D sketch: the sketch3d.* commands edit it`), and the `sketch3d` commands and query refuse a planar one.
- **One edit, one undo step.** Every `sketch3d.*` command but `sketch3d.create` names its sketch (`"sketch": "F2"`) and is one edit of the model: a segment or arc with its new points, attachments, axis or normal alignment, tangency and dimensions is solved with the support and the sources where they are now and taken whole, as one undo step (`Add Line in 3DSketch1`); one that does not solve, or whose input is invalid, is refused with nothing changed (definition, parameters, ids, history).
- Refused input: a coordinate that is not finite, a segment, radius or spacing of an arc's ends or of a spline's successive points at most 1e-6 mm, three Three-Point points on one line, a sense without an axis, a field of another mode, a driving spline length.

## In the reference

A 3D sketch holds points with three coordinates and lines, arcs, circles and splines through them, in a frame that follows its support (an origin plane, a construction plane or a planar face of the active component). It is a feature type of its own, `spatial_sketch`, with its own commands (`sketch3d.*`) and query (`sketch3d`): the planar `sketch.*` commands and the `sketch` query keep their meaning and refuse a 3D sketch (`3DSketch1 (F2) is a 3D sketch: the sketch3d.* commands edit it`), and the `sketch3d` commands and query refuse a planar one. A 3D sketch's closed loops in its sketch plane bound profile regions as a planar sketch's do ([below](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#profile-regions-of-3d-sketches)).

**One edit, one undo step.** Every `sketch3d.*` command but `sketch3d.create` names its sketch (`"sketch": "F2"`) and is one edit of the model: a segment or arc with its new points, attachments, axis or normal alignment, tangency and dimensions is solved with the support and the sources where they are now and taken whole, as one undo step (`Add Line in 3DSketch1`); one that does not solve, or whose input is invalid, is refused with nothing changed (definition, parameters, ids, history). Refused input: a coordinate that is not finite, a segment, radius or spacing of an arc's ends or of a spline's successive points at most 1e-6 mm, three Three-Point points on one line, a sense without an axis, a field of another mode, a driving spline length. Consistent redundant relations are kept with one warning (`a relation is redundant: ...`, its detail `k7 is redundant: ...`) and take no freedom; the query marks them `redundant`.

## Also described in

- [Import and export › .solidcraft import](../topics/import-and-export.md#solidcraft-import)
- [Mirror and patterns in a 3D sketch](../topics/mirror-and-patterns-in-a-3d-sketch.md)
- [Curvature comb: 3D sketch curves, tightest bends, a radius limit and a reading](../topics/curvature-comb-3d-sketch-curves-tightest-bends-a-radius-limit-and-a-reading.md)
- [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md)
- [3D sketches: `spatial_sketch` and `sketch3d` › 3D relations and dimensions](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#3d-relations-and-dimensions)
- [3D sketches: `spatial_sketch` and `sketch3d` › Linked references of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#linked-references-of-3d-sketches)
- [3D sketches: `spatial_sketch` and `sketch3d` › Points on faces of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#points-on-faces-of-3d-sketches)
- [3D sketches: `spatial_sketch` and `sketch3d` › Pipe and Sweep along 3D sketch curves](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#pipe-and-sweep-along-3d-sketch-curves)
- [3D sketches: `spatial_sketch` and `sketch3d` › Plane-bound shapes of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#plane-bound-shapes-of-3d-sketches)
- [3D sketches: `spatial_sketch` and `sketch3d` › Turning a planar sketch into a 3D sketch](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#turning-a-planar-sketch-into-a-3d-sketch)
- [3D sketches: `spatial_sketch` and `sketch3d` › Profile regions of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#profile-regions-of-3d-sketches)
- [3D sketches: `spatial_sketch` and `sketch3d` › Turning a 3D sketch back into 2D](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#turning-a-3d-sketch-back-into-2d)
- [3D sketches: `spatial_sketch` and `sketch3d` › Curves of 3D sketches that grow walls and surfaces](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#curves-of-3d-sketches-that-grow-walls-and-surfaces)
