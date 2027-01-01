# `datums`

Lists the construction planes, axes and points with their geometry; on request also the origin's planes and axes.

A query of [Datum queries: datums and datum](../topics/datum-queries-datums-and-datum.md). Asked as `{"query": "datums", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `origin` |  |  |  |  | (also the origin datums) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "origin": true,
  "query": "datums"
}
```

## Result

per datum: `uid`, `name`, `type` and its geometry; `display_size` and `display_offset` where set; `"screen_size": true` where Keep Screen Size is on; `folder` where it is in [a folder of the Construction folder](../topics/folders-of-sketches-and-construction.md); a construction plane's or axis's `drawn` (below)

## In the reference

**Where a construction plane or axis is drawn (`drawn`).** Without a `display_size` a construction plane or axis is drawn at the size and shape of what it is made from, worked out with the feature, so it follows the model. The `datums` and `datum` queries (and a construction feature's preview, under `datum`) give it as `drawn`:

- A plane through edges or points (and one on a face without an outline, and `perpendicular_at_point`, edge-on to its face): a square over where it cuts the boxes of the bodies its references are on, else over the referenced geometry.
- A plane made through a point (`three_points`, `edge_and_point`, `normal_to_line`, `normal_at_point`, `offset_through_point`, `tangent_at_point`, `perpendicular_at_point`) is drawn at the size above (or the default one), centred on its point as seen along its normal, the first one of three.
- An axis: along its edge's, faces', planes' or points' extent, else where it passes through their bodies' boxes.
- The margin all round: 5 % of the larger side, at least 3 mm. Nothing to measure (a `fixed` or `flange_wall` plane, an offset of an origin plane, a `fixed` axis): `default`, 100 mm about the datum's origin.
- A `display_size` draws a square of that side or a rectangle of that width and height (a line of that length) about the middle of the fitted extent (about the origin, or the point it is made through, without one); null brings the fitted extent back. Origin datums, points, joint origins and coordinate systems have no `drawn`.
- A plane's `display_offset` moves the `rect` from there and is in its `center`; `source` still says what sets the size.
- With Keep Screen Size on, `drawn` is still the size in millimetres.

## Also described in

- [Feature definitions › construction_plane, construction_axis, construction_point › Display size and Keep Screen Size](../topics/feature-definitions.md#display-size-and-keep-screen-size)
- [Feature definitions › coordinate_system](../topics/feature-definitions.md#coordinate_system)
- [Datum queries: datums and datum](../topics/datum-queries-datums-and-datum.md)
- [Measure](../topics/measure.md)
- [Joints › Joint features › Joint origin feature: joint_origin](../topics/joints.md#joint-origin-feature-joint_origin)
- [Annotations › `geometric_characteristics`](../topics/annotations.md#geometric_characteristics)
- [Visibility and display › Display size of planes and axes](../topics/visibility-and-display.md#display-size-of-planes-and-axes)
- [Folders of sketches and construction](../topics/folders-of-sketches-and-construction.md)
