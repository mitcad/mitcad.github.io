# `drawing_links`

Lists a sheet's leaders and offsets between its views: each one's two points where they are on the sheet now, an offset's distance on the paper and the distance there is now, and whether it holds or why not.

A query of [Leaders and offsets between a sheet's views › `drawing_links` query](../topics/leaders-and-offsets-between-a-sheets-views.md#drawing_links-query). Asked as `{"query": "drawing_links", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "query": "drawing_links",
  "sheet": 0
}
```

## In the reference

```json
{"query": "drawing_links", "drawing": "D1", "sheet": 0}
```

The sheet's leaders and offsets (`links`), each as it is kept (`id`, `type`, `first`, `second`, `text`, `axis`, `distance`) with `ends` (its two points on the sheet now, sheet millimetres, `null` for one lost), an offset's `scale` (paper millimetres per unit of its distance), `paper` (its distance on the paper) and `measured` (the distance there is now, in its unit), `held` and, when it is false, `error` (why: lost, or not holding).

## Also described in

- [Leaders and offsets between a sheet's views](../topics/leaders-and-offsets-between-a-sheets-views.md)
- [Leaders and offsets between a sheet's views › `add_drawing_link`](../topics/leaders-and-offsets-between-a-sheets-views.md#add_drawing_link)
