# `drawing_corners`

Lists the points a click picks on the views of a drawing sheet: the ends of their edges.

A query of [Picks on drawing views › The corners a sheet shows](../topics/picks-on-drawing-views.md#the-corners-a-sheet-shows). Asked as `{"query": "drawing_corners", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` |  |  |  |  |  |
| `sheet` |  |  |  |  | (0) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "drawing": "D1",
  "query": "drawing_corners",
  "sheet": 0
}
```

## Result

`views`: for each drawn view of the sheet its `view` and `points` (sheet mm), the ends of its edges that a click picks (`"point": "start"` or `"end"`, the same candidates as `drawing_pick`'s; on a section the ends of its cut lines' pieces too; and where the straight line drawn for a circle seen edge on or a round face seen from the side ends in a corner) that lie on a line the view draws as visible and that the view sees (inside a detail's circle, outside a break), each place once; a view the model could not draw is left out

## In the reference

The application draws them as dots while its Preferences › Display › *Always show corners in drawings* is on; they are never written to a file, an export or a print. Class: the model's. When the view's picks are not worked out yet, `drawing_corners` works them out (and the trace prints their build, [Picks kept between picks](../topics/picks-on-drawing-views.md#picks-kept-between-picks)).

## Also described in

- [Detail views › Edges a detail's circle cuts](../topics/detail-views.md#edges-a-details-circle-cuts)
- [Picks on drawing views › The corners a sheet shows](../topics/picks-on-drawing-views.md#the-corners-a-sheet-shows)
- [Picks on drawing views › Picks kept between picks](../topics/picks-on-drawing-views.md#picks-kept-between-picks)
- [Annotations on drawing views › Picks on drawing views](../topics/annotations-on-drawing-views.md#picks-on-drawing-views)
- [Drawing annotations' commands and queries › `drawing_pick`](../topics/drawing-annotations-commands-and-queries.md#drawing_pick)
