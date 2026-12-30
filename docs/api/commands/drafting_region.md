# `drafting_region`

Makes regions of closed objects, one undo step: each closed polyline, circle, full ellipse and closed spline, and each chain of lines, arcs, open polylines, elliptical arcs and open splines meeting end to end that closes, becomes a region on the current layer; the objects used are erased. Refused when nothing closes.

A command of [2D drafting › Drafting regions › `drafting_region`](../topics/2d-drafting.md#drafting_region). Run as `{"cmd": "drafting_region", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `handles` | array of string |  |  | yes | The objects, by their handles |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the model space |

## Example

```json
{
  "cmd": "drafting_region",
  "drawing": "D1",
  "handles": [
    "2A",
    "2B"
  ]
}
```

## Result

drawing, handles (the regions), erased, not_closed (how many objects form no closed loop).

## Refusals and errors

- Refused when nothing closes (`The selected objects form no closed loop.`).
- Refused when nothing closes.

## In the reference

```json
{"cmd": "drafting_region", "drawing": "D1", "handles": ["2A", "2B"]}
```

Each closed polyline (or one whose ends meet), circle, full ellipse and closed spline among `handles`, and each chain of lines, arcs, open polylines, elliptical arcs and open splines meeting end to end that closes, becomes a region on the current layer; the objects used are erased. One undo step (`Region in Drawing1`). Refused when nothing closes (`The selected objects form no closed loop.`). Answer: `drawing`, `handles` (the regions), `erased`, `not_closed` (the objects that form no closed loop).
