# `move_drawing_views`

Moves views to another sheet of their drawing: the same views (ids, letters) with their annotations, sketches, drawn lines, breaks, local sections, labels and choices. Each keeps its place where it fits the sheet, else they go together clear of the other views. The views made from one stay and keep it as their parent: its cutting line, circle and letters stay on the parent's sheet, naming the other sheet. Leaders and offsets to a view left behind are removed. A revolved cross-section goes with its parent only; not on a cut sheet. One undo step; views on the sheet already change nothing.

A command of [Views moved to another sheet](../topics/views-moved-to-another-sheet.md). Run as `{"cmd": "move_drawing_views", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `sheet` | integer |  |  | yes | The sheet they go on, from 0 |
| `views` | array of integer |  |  | yes | The views moved, by their ids in the drawing, on whichever sheets they are (the drawing query lists them) |

## Example

```json
{
  "cmd": "move_drawing_views",
  "drawing": "D1",
  "sheet": 1,
  "views": [
    3,
    4
  ]
}
```

## Result

drawing, sheet, views (those moved), links_removed (how many leaders and offsets).

`drawing`, `sheet`, `views` (those moved), `links_removed` (how many leaders and offsets were removed); undo step `Move view 3 to Sheet2 of Drawing1` or `Move 3 views to Sheet2 of Drawing1`

## In the reference

```json
{"cmd": "move_drawing_views", "drawing": "D1", "views": [3], "sheet": 1}
→ {"drawing": "D1", "sheet": 1, "views": [3], "links_removed": 0}
```

The view that moves is the same view, not a copy: it keeps its id and its letter, its annotations with their inspection balloons, the fiducials on it, its view sketches, drawn lines, breaks, local sections, label, line styles and hidden marks, and the frame of a model space view its layer and its lock. A linked drawing view moves too. Views on the sheet already stay as they are; when none moves there is no undo step.

## Also described in

- [Views moved to another sheet](../topics/views-moved-to-another-sheet.md)
- [2D drafting: details of a model space view](../topics/2d-drafting-details-of-a-model-space-view.md)
