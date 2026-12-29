# `add_drawing_link`

Links what two views of a sheet show, one undo step (Add Linked Leader, Add Offset). A leader: a thin line from the second point to an arrowhead on the first, its text at the second, both ends following their views and drafted items whenever they move. An offset: drives the second point's view along the sheet's x or y so that the second point lies distance from the first (the distance there is now when left out), held after every later change; two offsets of a view along both axes hold it in place. Each point is a pick of a design view, a point of the drafting a model space view shows (a block reference's too), or a point of the sheet.

A command of [Leaders and offsets between a sheet's views › `add_drawing_link`](../topics/leaders-and-offsets-between-a-sheets-views.md#add_drawing_link). Run as `{"cmd": "add_drawing_link", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `first` | object |  |  | yes | A leader's arrowhead; an offset's fixed point |
| `second` | object |  |  | yes | A leader's other end; the point whose view an offset moves |
| `sheet` | integer |  |  | yes | The sheet (from 0) both points are on |
| `type` | one of `leader`, `offset` |  |  | yes | A linked leader or a driving offset |
| `axis` | one of `x`, `y` |  |  | no | An offset's axis on the sheet |
| `distance` | number | mm |  | no | An offset's distance from the first point to the second along its axis, signed, in the first point's space: the drafting's unit on a model space view, model millimeters on a design view, paper millimeters on the sheet |
| `text` | string |  |  | no | A leader's text at its second end; an empty one takes it away |

## Example

```json
{
  "cmd": "add_drawing_link",
  "drawing": "D1",
  "first": {
    "at": [
      120,
      140
    ],
    "view": 1
  },
  "second": {
    "entity": "2A",
    "point": [
      10,
      5
    ],
    "view": 2
  },
  "sheet": 0,
  "type": "leader"
}
```

```json
{
  "axis": "x",
  "cmd": "add_drawing_link",
  "distance": 1000,
  "drawing": "D1",
  "first": {
    "entity": "2A",
    "point": [
      0,
      0
    ],
    "view": 2
  },
  "second": {
    "at": [
      120,
      140
    ],
    "view": 1
  },
  "sheet": 0,
  "type": "offset"
}
```

## Result

drawing, sheet, link (its id) and entry (as drawing_links lists it).

## Refusals and errors

- Refused in words: an offset of a view kept in line with its parent along that axis (a projected view beside or above it: hold it along the other axis or turn its alignment off), one held along that axis by another offset already, an offset whose first point would move with the view it moves (the view itself, a view from it, or one held to it), a point that is not found (nothing to hold on to near a click, an item gone, a point outside the view's window).

## In the reference

```json
{"cmd": "add_drawing_link", "drawing": "D1", "sheet": 0, "type": "leader",
 "first": {"view": 1, "at": [120, 140]},
 "second": {"view": 2, "entity": "2A", "point": [10, 5]}, "text": "V1"}
{"cmd": "add_drawing_link", "drawing": "D1", "sheet": 0, "type": "offset",
 "first": {"view": 2, "entity": "2A", "point": [0, 0]},
 "second": {"view": 1, "at": [120, 140]}, "axis": "x", "distance": 1000}
```

- `type`: `leader` or `offset`; `first` and `second` the two points as above, on views of `sheet`.
- A leader: `text` (optional), no `axis` or `distance`.
- An offset: `axis` (`x` or `y`) and `distance`; left out, the distance there is now (a view dropped in place and then held there). Its second point is on the view it moves, not on the first point's view.
- Refused in words: an offset of a view kept in line with its parent along that axis (a projected view beside or above it: hold it along the other axis or turn its alignment off), one held along that axis by another offset already, an offset whose first point would move with the view it moves (the view itself, a view from it, or one held to it), a point that is not found (nothing to hold on to near a click, an item gone, a point outside the view's window).
- One undo step, `Add Linked Leader` or `Add Offset`; the view moved by the offset with it. Answer: `drawing`, `sheet`, `link` (its id, the drawing's own, apart from its annotations' and views') and `entry` (as `drawing_links` lists it).

## Also described in

- [Leaders and offsets between a sheet's views › `edit_drawing_link`](../topics/leaders-and-offsets-between-a-sheets-views.md#edit_drawing_link)
- [Leaders and offsets between a sheet's views › `drawing_link_distance` query](../topics/leaders-and-offsets-between-a-sheets-views.md#drawing_link_distance-query)
