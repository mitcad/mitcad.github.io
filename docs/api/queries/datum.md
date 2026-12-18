# `datum`

Gives the geometry of one construction plane, axis or point, or of a plane or axis of the origin.

A query of [Queries › Analysis queries](../topics/queries.md#analysis-queries). Asked as `{"query": "datum", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  | (`F3` or `xy`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`type` `plane`: `origin`, `normal`, `x_axis`, `y_axis`; `axis`: `origin`, `direction`; `point`: `point`; `display_size` and `drawn` as `datums` gives them

## In the reference

`analysis_shape(request)` returns a shape handle for display, null when there is none:

## Also described in

- [Feature definitions › construction_plane, construction_axis, construction_point](../topics/feature-definitions.md#construction_plane-construction_axis-construction_point)
- [Commands › Visibility and display › Display size of construction planes and axes](../topics/commands.md#display-size-of-construction-planes-and-axes)
- [Queries › Analysis queries](../topics/queries.md#analysis-queries)
- [Preview](../topics/preview.md)
- [The choices of a press held still on a view](../topics/the-choices-of-a-press-held-still-on-a-view.md)
- [Drawing picks: a round face only where the view draws it](../topics/drawing-picks-a-round-face-only-where-the-view-draws-it.md)
- [Plane Along Path's path limits in its preview](../topics/plane-along-paths-path-limits-in-its-preview.md)
- [Plane Along Path's Distance handle](../topics/plane-along-paths-distance-handle.md)
- [A construction plane's or axis's display size with its feature, and Keep Screen Size](../topics/a-construction-planes-or-axiss-display-size-with-its-feature-and-keep-screen-size.md)
- [Selections by names and as entities](../topics/selections-by-names-and-as-entities.md)
- [Annotations › Datums and feature control frames](../topics/annotations.md#datums-and-feature-control-frames)
- [Annotations on drawing views](../topics/annotations-on-drawing-views.md)
- [A drawn line's own edge, the hovered body and the preview's value](../topics/a-drawn-lines-own-edge-the-hovered-body-and-the-previews-value.md)
- [Coordinate System](../topics/coordinate-system.md)
