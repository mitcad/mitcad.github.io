# `interference`

Finds the pairs of bodies that pass through each other and the volume each pair shares, each body where the design places it: once per occurrence that shows it, so that occurrences of one component are checked against each other.

A query of [Queries › Analysis queries](../topics/queries.md#analysis-queries). Asked as `{"query": "interference", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  | `all` | no | (default all; each a body uid, every placement of the body, or `{"body", "occurrence"}`, the body where that occurrence path places it, by ids or names), or `name` (a kept interference check: its… |
| `min_volume` | value | mm³ | `1e-6` | no | (mm³, default 1e-6) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`bodies` (count of the placements checked), `pairs`: `a`, `b` (body uids), `names`, `volume`, and where a component places either body `occurrences` (the two paths by ids, `""` for a root body) and `occurrence_names` (the same by names); `warning` (text for an agent) when no `bodies` were given and the design's bodies make more than 1000 pairs (Long analyses bounded)

## In the reference

`analysis_shape(request)` returns a shape handle for display, null when there is none:

## Also described in

- [Feature definitions › extrude › Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)
- [Feature definitions › hole](../topics/feature-definitions.md#hole)
- [Queries › Analysis queries](../topics/queries.md#analysis-queries)
- [How volumes and areas are computed](../topics/how-volumes-and-areas-are-computed.md)
- [Narrow gaps between bodies printed in place](../topics/narrow-gaps-between-bodies-printed-in-place.md)
- [Assembly paths](../topics/assembly-paths.md)
- [Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)
- [Long analyses bounded](../topics/long-analyses-bounded.md)
- [Interference checks kept in the document](../topics/interference-checks-kept-in-the-document.md)
- [Interference where the design places the bodies](../topics/interference-where-the-design-places-the-bodies.md)
