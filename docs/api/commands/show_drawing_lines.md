# `show_drawing_lines`

Show All Lines: every line a view's choices leave out (edit_drawing_line's shown false) drawn again, one undo step; nothing to show changes nothing.

A command of [Hidden lines and center marks in drawing views](../topics/hidden-lines-and-center-marks-in-drawing-views.md). Run as `{"cmd": "show_drawing_lines", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `view` | integer |  |  | yes | The view by its id in the drawing (the drawing query lists them) |

## Example

```json
{
  "cmd": "show_drawing_lines",
  "drawing": "D1",
  "view": 1
}
```

## Result

drawing, view, shown (how many choices).

`drawing`, `view`, `shown` (how many choices drew their lines again); undo step `Show all lines in view 1 of Drawing1`; none left out changes nothing

## In the reference

- **Back again.** `show_drawing_lines` (*Show All Lines*) sets every choice of the view shown; `reset` of a body's or an occurrence's choice (*Reset to View Style* of Its Body or Its Component) also draws again the lines of the edges (and bodies) it covers that were left out.

## Also described in

- [Hidden lines and center marks in drawing views](../topics/hidden-lines-and-center-marks-in-drawing-views.md)
- [Hide one edge of a view](../topics/hide-one-edge-of-a-view.md)
