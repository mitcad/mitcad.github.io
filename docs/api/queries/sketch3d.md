# `sketch3d`

Gives a 3D sketch: its support, frame, points and curves, and on request a path through its curves.

A query of [Queries › sketch3d](../topics/queries.md#sketch3d). Asked as `{"query": "sketch3d", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  |  |
| `path` |  |  |  | no | (optional: {`curves`, `chain`, `reversed`}, a route, below) |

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

`uid`, `name`, `type` (`spatial_sketch`), `support`, `frame` {`origin`, `x_axis`, `y_axis`, `normal`} (null when the support was not found), `points` [{`id`, `at` (local, solved), `position` (component), `determined`, `on_sketch_plane`}], `curves` (as in the definition, with `plane_bound`, `determined` and `geometry`: a line's `start`, `end`, `length`; an arc's or circle's `normal`, `radius` and an arc's `sweep` and `length`; an ellipse's `major`, `minor` and `normal`; a spline's `degree`, `knots`, `weights`, `control_points`, and an open fit-point spline's `end_tangents` [start, end] (C'(t), where its tangent handles are); a reference curve's, as found from its source before the solve, also when it failed: `kind` `line` (`start`, `end`), `conic` (`center`, `normal`, `x_axis`, `major`, `minor`, `start`, `end`, `closed`), `bspline` (`degree`, `poles`, `weights`, `knots`) or `helix` (`center`, `axis`, `x_axis`, `radius`, `pitch`, `start`, `end`), local coordinates), `constraints` (as in the definition, with `in_plane`, a tangency's solved `sense`, an attachment's `target` as found before the solve, `redundant`), `dimensions` (as in the definition with `value` the parameter's name, `driven`, `expression`, `measured`, `in_plane`, `redundant`), `references` (the [linked reference records](../topics/3d-sketch-commands.md#linked-references-of-3d-sketches)), `chains` (below), `evaluated`, `status` {`dof`, `fully_constrained`, `determined` {`points`, `lines`, `curves`}, `redundant`, `measured` {`k3`: value}} (null when it did not solve), `warnings`; when there are any: `patterns` ([Mirrors and patterns](../topics/3d-sketch-commands.md#mirrors-and-patterns-in-a-3d-sketch)), `texts` [{…, `id`, `plane` (`XY`, `YZ`, `ZX` or `rotated`), `outline` or `outline_error`}] (a text that follows parameters with the text and numbers they give now), `failure` (below), `planar` (the records a converted sketch keeps in the plane); when it has a planar view: `regions` (the profile regions' keys) and `plane_curves` (its curves in its sketch plane); when it solved: `flat` (whether `sketch3d.convert_to_2d` can turn it into 2D), `off_plane` and `off_plane_messages` (what lies out of the plane, when anything does); with `path`: `route`

## In the reference

```json
{"query": "sketch3d", "uid": "F3",
 "path": {"curves": ["c6", "c3"], "chain": false, "reversed": false}}
```

## Also described in

- [A sketch's curves, listed alone](../topics/a-sketchs-curves-listed-alone.md)
- [Feature definitions › spatial_sketch](../topics/feature-definitions.md#spatial_sketch)
- [Feature definitions › spatial_sketch › Support, frame and values of a 3D sketch](../topics/feature-definitions.md#support-frame-and-values-of-a-3d-sketch)
- [Feature definitions › spatial_sketch › Profile regions of a 3D sketch](../topics/feature-definitions.md#profile-regions-of-a-3d-sketch)
- [Feature definitions › spatial_sketch › Curves of a 3D sketch that grow walls and surfaces](../topics/feature-definitions.md#curves-of-a-3d-sketch-that-grow-walls-and-surfaces)
- [Feature definitions › spatial_sketch › 3D sketch curves as paths](../topics/feature-definitions.md#3d-sketch-curves-as-paths)
- [3D sketch commands](../topics/3d-sketch-commands.md)
- [3D sketch commands › Drawing in a 3D sketch › Shapes on a frame plane](../topics/3d-sketch-commands.md#shapes-on-a-frame-plane)
- [3D sketch commands › Relations and dimensions of 3D sketches › 3D relations and dimensions](../topics/3d-sketch-commands.md#3d-relations-and-dimensions)
- [3D sketch commands › Linked references of 3D sketches](../topics/3d-sketch-commands.md#linked-references-of-3d-sketches)
- [3D sketch commands › Mirrors and patterns in a 3D sketch](../topics/3d-sketch-commands.md#mirrors-and-patterns-in-a-3d-sketch)
- [3D sketch commands › Turning a planar sketch into a 3D sketch](../topics/3d-sketch-commands.md#turning-a-planar-sketch-into-a-3d-sketch)
- [3D sketch commands › Turning a 3D sketch back into 2D](../topics/3d-sketch-commands.md#turning-a-3d-sketch-back-into-2d)
- [Queries › sketch3d](../topics/queries.md#sketch3d)
- [Curvature comb](../topics/curvature-comb.md)
- [Import and export › .solidcraft import](../topics/import-and-export.md#solidcraft-import)
