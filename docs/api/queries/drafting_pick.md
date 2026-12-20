# `drafting_pick`

Gives the 2D drafting entity of a drawing's model space, or of a sheet's paper space, nearest to a point within a tolerance, with its distance: only one of given types if asked, a dimension found on its own lines and text.

A query of [2D drafting › `drafting_pick`](../topics/2d-drafting.md#drafting_pick). Asked as `{"query": "drafting_pick", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "at": [
    10,
    0.2
  ],
  "drawing": "D1",
  "query": "drafting_pick",
  "tolerance": 0.5
}
```

## In the reference

```json
{"query": "drafting_pick", "drawing": "D1", "at": [10, 0.2], "tolerance": 0.5}
```

- The entity of the space (`sheet` as above) nearest to `at` within `tolerance` (the space's unit): `entity` (null when none) and its `distance`. Through the space's spatial index: only the chunks near the point are looked at.
- `types` (DXF types, `["LINE", "LWPOLYLINE"]`, without case): only the nearest of those. A dimension is found on its own lines, arrowheads and text, not in the box round its points (unless `types` asks for dimensions): "2D drafting: a dimension's pick area" at the end.

## Also described in

- [2D drafting: a dimension's pick area](../topics/2d-drafting-a-dimensions-pick-area.md)
- [2D drafting: live previews of the running command › `drafting_preview`](../topics/2d-drafting-live-previews-of-the-running-command.md#drafting_preview)
