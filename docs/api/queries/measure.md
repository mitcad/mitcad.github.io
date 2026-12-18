# `measure`

Measures one selection (a body's volume, a face's area, an edge's length, a point, a circle, an axis or a plane) or two together: their minimum distance, offset and angle.

A query of [Queries › Analysis queries](../topics/queries.md#analysis-queries). Asked as `{"query": "measure", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `a` |  |  |  |  |  |
| `b` |  |  |  | no | (optional) selections |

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

`a`, `b`: `kind` and `volume`, `area`, `length`, `point`, `circle` {`center`, `axis`, `radius`, `sweep`}, `axis` {`origin`, `direction`} (*Measure with axes*), `plane` {`origin`, `normal`} of a planar face or a datum plane (the middle of the face on its plane, the normal out of the material) as they apply; with `b` also `between`: `main` (`"offset"` or `"distance"`), `main_points` (the main dimension's two endpoints), `distance` (the finite shapes' minimum), `on_a`, `on_b`, `inside`, `angle` (null unless both have a normal, a direction or an axis), `offset` (only for two parallel planes, *Measure in the design*), `axis_distance`, `axis_points`, `center_distance` (*Measure with axes*)

## In the reference

```json
{"query": "measure", "a": {"body": "F2.b0", "face": "F2:end(r{c1})"}, "b": {"datum": "xy"}}
```

## Also described in

- [Queries › Analysis queries](../topics/queries.md#analysis-queries)
- [A comparison cut short measures both sides and every face](../topics/a-comparison-cut-short-measures-both-sides-and-every-face.md)
- [Measure: a toroidal face's ring](../topics/measure-a-toroidal-faces-ring.md)
- [Measure's live readout: boundary length and the click](../topics/measures-live-readout-boundary-length-and-the-click.md)
- [Tangent distance from a line that cuts the circle](../topics/tangent-distance-from-a-line-that-cuts-the-circle.md)
- [A full circle keeps its cap past the radius](../topics/a-full-circle-keeps-its-cap-past-the-radius.md)
- [Measure: a planar face's Outer and Inner boundary lengths](../topics/measure-a-planar-faces-outer-and-inner-boundary-lengths.md)
- [Sketch dimensions from a line's or an arc's midpoint](../topics/sketch-dimensions-from-a-lines-or-an-arcs-midpoint.md)
- [Measured Parameter](../topics/measured-parameter.md)
- [Measure: a curved face's Outer and Inner boundary lengths](../topics/measure-a-curved-faces-outer-and-inner-boundary-lengths.md)
- [Measure in the design](../topics/measure-in-the-design.md)
- [Selections by names and as entities](../topics/selections-by-names-and-as-entities.md)
- [Bounded face separation](../topics/bounded-face-separation.md)
- [Measure with axes](../topics/measure-with-axes.md)
- [Measurement objects](../topics/measurement-objects.md)
- [Comments](../topics/comments.md)
- [How volumes and areas are computed](../topics/how-volumes-and-areas-are-computed.md)
- [Narrow gaps between bodies printed in place](../topics/narrow-gaps-between-bodies-printed-in-place.md)
- [Assembly paths](../topics/assembly-paths.md)
- [Exploded views](../topics/exploded-views.md)
