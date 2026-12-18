# `kerf_cuts`

Gives a Kerf Cuts feature's kerf layout, or the previewed one's: the number of kerfs, their width, spacing and centers along the board, the wood between them, how open they stay at the target bend, the bend's radii, angle and arc, and the board's thickness, cut depth and length.

A query of [Kerf Cuts: `kerf_cuts`](../topics/kerf-cuts-kerf_cuts.md). Asked as `{"query": "kerf_cuts", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  | (a Kerf Cuts feature), or `preview: true` for the previewed `add_feature` or `edit_feature` |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "kerf_cuts",
  "uid": "F2"
}
```

```json
{
  "preview": true,
  "query": "kerf_cuts"
}
```

## Result

`uid`, `name`, `status` and `error` (not with `preview`), and from the last evaluation, also of one whose cut failed after the layout: `count`, `kerf_width` (at the face), `included_angle_deg`, `per_side_deg`, `spacing` and `wood_between` (null for one kerf), `centers` (from the end), `gap_at_target` (how open each kerf still is at the target), `outside_radius`, `inside_radius`, `angle_deg`, `arc_length`, `thickness`, `depth`, `board_length` and `warnings`. Refused: `preview` with no Kerf Cuts being previewed (`no Kerf Cuts feature is being previewed`), a `uid` that is no Kerf Cuts (`F2 is not a Kerf Cuts feature`)

## Refusals and errors

- Refused: `preview` with no Kerf Cuts being previewed (`no Kerf Cuts feature is being previewed`), a `uid` that is no Kerf Cuts (`F2 is not a Kerf Cuts feature`)
