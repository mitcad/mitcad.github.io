# `datum`

Gives the geometry of one construction plane, axis or point, or of a plane or axis of the origin.

A query of [Datum queries: datums and datum](../topics/datum-queries-datums-and-datum.md). Asked as `{"query": "datum", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  | (`F3`, or an origin datum by id or name in any case: `"xy"`, `"XY"`, `"xz"`, `"yz"`, `"x"`, `"y"`, `"z"`, `"origin"`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "datum",
  "uid": "F3"
}
```

## Result

`type` `plane`: `origin`, `normal`, `x_axis`, `y_axis`; `axis`: `origin`, `direction`; `point`: `point`; `display_size`, `display_offset`, `screen_size` and `drawn` as `datums` gives them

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

- [Preview](../topics/preview.md)
- [Dependencies of a design object](../topics/dependencies-of-a-design-object.md)
- [Feature definitions › construction_plane, construction_axis, construction_point](../topics/feature-definitions.md#construction_plane-construction_axis-construction_point)
- [Feature definitions › construction_plane, construction_axis, construction_point › Path limits in the preview](../topics/feature-definitions.md#path-limits-in-the-preview)
- [Feature definitions › construction_plane, construction_axis, construction_point › Display size and Keep Screen Size](../topics/feature-definitions.md#display-size-and-keep-screen-size)
- [Feature definitions › coordinate_system](../topics/feature-definitions.md#coordinate_system)
- [Datum queries: datums and datum](../topics/datum-queries-datums-and-datum.md)
- [Measure › Selections by names and as entities](../topics/measure.md#selections-by-names-and-as-entities)
- [Section Analysis › The section query and the shapes](../topics/section-analysis.md#the-section-query-and-the-shapes)
- [Replace Component](../topics/replace-component.md)
- [Picks on drawing views › What a click takes](../topics/picks-on-drawing-views.md#what-a-click-takes)
- [Picks on drawing views › The choices of a press held still](../topics/picks-on-drawing-views.md#the-choices-of-a-press-held-still)
- [Annotations](../topics/annotations.md)
- [Annotations › `add_annotation`](../topics/annotations.md#add_annotation)
- [Annotations › Datums and feature control frames](../topics/annotations.md#datums-and-feature-control-frames)
- [Annotations on drawing views](../topics/annotations-on-drawing-views.md)
- [Annotations on drawing views › Picks on drawing views](../topics/annotations-on-drawing-views.md#picks-on-drawing-views)
- [Annotations on drawing views › Picks on drawing views › What a click picks](../topics/annotations-on-drawing-views.md#what-a-click-picks)
- [Annotations on drawing views › Colours, letters and hidden annotations](../topics/annotations-on-drawing-views.md#colours-letters-and-hidden-annotations)
- [Drawing annotations' commands and queries › `drawing_pick`](../topics/drawing-annotations-commands-and-queries.md#drawing_pick)
