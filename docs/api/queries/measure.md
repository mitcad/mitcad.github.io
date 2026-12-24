# `measure`

Measures one selection (a body's volume, a face's area, an edge's length, a point, a circle, the diameter of the hole a rim goes round, an axis or a plane) or two together: their minimum distance, offset and angle.

A query of [Measure](../topics/measure.md). Asked as `{"query": "measure", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `a` |  |  |  |  |  |
| `b` |  |  |  | no | (optional) selections ([Selections by names and as entities](../topics/measure.md#selections-by-names-and-as-entities)) |
| `a_at` |  |  |  |  |  |
| `b_at` |  |  |  | no | (optional, where a click hit each pick, [Where a pick was clicked](../topics/measure.md#where-a-pick-was-clicked)) |
| `face_range` |  |  |  | no | (optional, two faces, [Bounded face separation](../topics/measure.md#bounded-face-separation)) |
| `explode` |  |  |  | no | (optional, [Measure in an exploded view](../topics/measure.md#measure-in-an-exploded-view)) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "a": {
    "body": "F2.b0",
    "face": "F2:end(r{c1})"
  },
  "b": {
    "datum": "xy"
  },
  "query": "measure"
}
```

```json
{
  "a": {
    "body": "F1.b0",
    "face": "F1:top"
  },
  "query": "measure"
}
```

```json
{
  "a": {
    "body": "F1.b0",
    "face": "F1:side0"
  },
  "query": "measure"
}
```

## Result

`a`, `b`: `kind` and `volume`, `area`, `length`, `point`, `circle` {`center`, `axis`, `radius`, `sweep`}, `wall` {`diameter`, `radius`} of the cylindrical face a closed edge that is no circle goes round ([Measure in the design](../topics/measure.md#measure-in-the-design)), `axis` {`origin`, `direction`} ([Measure with axes](../topics/measure.md#measure-with-axes)), `plane` {`origin`, `normal`} of a planar face or a datum plane (the middle of the face on its plane, the normal out of the material), a face's `boundary_length`, `outer_boundary_length`, `inner_boundary_length` ([Boundary lengths of a face](../topics/measure.md#boundary-lengths-of-a-face)), a sheet body's `flat_pattern` ([A sheet body's Flat Pattern boundary](../topics/measure.md#a-sheet-bodys-flat-pattern-boundary)), a toroidal face's `torus` ([A toroidal face's ring](../topics/measure.md#a-toroidal-faces-ring)), `occurrence` (the path resolved, by ids, for a selection that gave one), `at` (for a pick with a click) as they apply; with `b` also `between`: `main` (`"offset"` or `"distance"`), `main_points` (the main dimension's two endpoints), `distance` (the finite shapes' minimum), `on_a`, `on_b`, `inside`, `angle` (null unless both have a normal, a direction or an axis), `offset` (only for two parallel planes, [Measure in the design](../topics/measure.md#measure-in-the-design)), `axis_distance`, `axis_points`, `center_distance`, `max_distance`, `max_points` (two round picks with parallel axes, their farthest points across the axes) ([Measure with axes](../topics/measure.md#measure-with-axes)), `maximum_distance` (with `face_range`)

## In the reference

The distance between an extrusion's end face and a datum plane, and the area of the end face:

```json
{"query": "measure", "a": {"body": "F2.b0", "face": "F2:end(r{c1})"}, "b": {"datum": "xy"}}
```

## Also described in

- [Sketch commands › Sketch dimensions from a line's or an arc's midpoint](../topics/sketch-commands.md#sketch-dimensions-from-a-lines-or-an-arcs-midpoint)
- [Kinds of sketch dimensions › Tangent distance from a line that cuts the circle](../topics/kinds-of-sketch-dimensions.md#tangent-distance-from-a-line-that-cuts-the-circle)
- [Kinds of sketch dimensions › A full circle keeps its cap past the radius](../topics/kinds-of-sketch-dimensions.md#a-full-circle-keeps-its-cap-past-the-radius)
- [Feature definitions › measured_parameter](../topics/feature-definitions.md#measured_parameter)
- [Measure](../topics/measure.md)
- [Measure › Measure in the design](../topics/measure.md#measure-in-the-design)
- [Measure › Measure in an exploded view](../topics/measure.md#measure-in-an-exploded-view)
- [Measure › Boundary lengths of a face](../topics/measure.md#boundary-lengths-of-a-face)
- [Measure › A sheet body's Flat Pattern boundary](../topics/measure.md#a-sheet-bodys-flat-pattern-boundary)
- [Measure › Where a pick was clicked](../topics/measure.md#where-a-pick-was-clicked)
- [Measurement objects](../topics/measurement-objects.md)
- [Physical Properties › How volumes and areas are computed](../topics/physical-properties.md#how-volumes-and-areas-are-computed)
- [Minimum distance](../topics/minimum-distance.md)
- [Curvature comb](../topics/curvature-comb.md)
- [Interference](../topics/interference.md)
- [Exploded views › Exploded views in drawings, export and Measure](../topics/exploded-views.md#exploded-views-in-drawings-export-and-measure)
- [Assembly paths](../topics/assembly-paths.md)
- [Interference checks › Interference where the design places the bodies](../topics/interference-checks.md#interference-where-the-design-places-the-bodies)
- [Weld symbols on drawing views](../topics/weld-symbols-on-drawing-views.md)
- [Narrow gaps between bodies printed in place](../topics/narrow-gaps-between-bodies-printed-in-place.md)
