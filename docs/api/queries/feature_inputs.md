# `feature_inputs`

Gives the edges and faces a feature picked, as they were at its last build, as polylines and meshes for the view.

A query of [Feature inputs](../topics/feature-inputs.md). Asked as `{"query": "feature_inputs", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  | (the feature) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "feature_inputs",
  "uid": "F4"
}
```

## Result

`uid`, `name`, `stored` (whether the feature's last build kept inputs), `edges` (the picked edges, one polyline each: `[[x, y, z], …]`, millimetres in the feature's component; empty when none are kept)

## Also described in

- [Queries](../topics/queries.md)
- [Feature definitions › weld](../topics/feature-definitions.md#weld)
- [Welds and cosmetic beads on drawing views](../topics/welds-and-cosmetic-beads-on-drawing-views.md)
- [Support Regions: support_regions](../topics/support-regions-support_regions.md)
- [Infill Zones: infill_zones](../topics/infill-zones-infill_zones.md)
