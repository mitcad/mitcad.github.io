# `datums`

Lists the construction planes, axes and points with their geometry; on request also the origin's planes and axes.

A query of [Queries › Analysis queries](../topics/queries.md#analysis-queries). Asked as `{"query": "datums", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `origin` |  |  |  |  | (also the origin datums) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

per datum: `uid`, `name`, `type` and its geometry; `display_size` where set; a construction plane's or axis's `drawn` (where the application draws it: `rect` or `segment`, `source`, `size`; [Display size of construction planes and axes](../topics/commands.md#display-size-of-construction-planes-and-axes))

## Also described in

- [Commands › Visibility and display › Display size of construction planes and axes](../topics/commands.md#display-size-of-construction-planes-and-axes)
- [Queries › Analysis queries](../topics/queries.md#analysis-queries)
- [Joints › Feature definitions](../topics/joints.md#feature-definitions)
- [A construction plane's or axis's display size with its feature, and Keep Screen Size](../topics/a-construction-planes-or-axiss-display-size-with-its-feature-and-keep-screen-size.md)
- [Annotations › Datums and feature control frames](../topics/annotations.md#datums-and-feature-control-frames)
- [Coordinate System](../topics/coordinate-system.md)
