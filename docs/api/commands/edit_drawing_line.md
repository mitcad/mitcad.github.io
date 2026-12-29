# `edit_drawing_line`

A width, a pattern, a color and whether they are drawn for the lines of an edge, a body or an occurrence in one view, or (reset) the view's own lines again; several edges at once with edges, one undo step. A new choice starts as its lines are drawn. An edge given only shown is hidden or drawn again and nothing else (Hide Edge, Show Edge…); the drawing query's view lists such edges in hidden_edges. Not on a cut sheet.

A command of [Line styles in drawing views](../topics/line-styles-in-drawing-views.md). Run as `{"cmd": "edit_drawing_line", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `view` | integer |  |  | yes | The view by its id in the drawing (the drawing query lists them) |
| `at` | array of number | mm |  | no | A point on the view: the edge a click there picks: [x, y] in sheet mm |
| `body` | string |  |  | no | Instead of at: the body (F2.b0) |
| `color` | one of `auto`, `red`, `yellow`, `green`, `cyan`, `blue`, `magenta`, `gray` |  |  | no | The visible lines' color; auto: the sheet's ink |
| `edge` | string |  |  | no | With body: the edge's topological name |
| `edges` | array of object |  |  | no | Instead of at, body, occurrence and edge: several edges of the view, each by its body, occurrence and topological name, given the same choice (result: lines) |
| `occurrence` | string |  |  | no | With body: the occurrence path that places it (O1/O4) |
| `of` | one of `edge`, `body`, `component` |  |  | no | What of the edge picked at at: its lines (the default), its body's or its occurrence's |
| `pattern` | one of `continuous`, `dashed`, `chain`, `phantom` |  |  | no | The lines' pattern |
| `reset` | boolean |  | `false` | no | The view's own lines again: the choice removed (of a body or an occurrence: the lines of its edges left out drawn again too) |
| `shown` | boolean |  | `true` | no | Whether the lines are drawn: false leaves them out of the view (its hidden lines too), on the sheet, in print and in the exported files |
| `width` | one of `thin`, `thick`, `extra_thick` |  |  | no | The lines' width |

## Example

```json
{
  "at": [
    110,
    140
  ],
  "cmd": "edit_drawing_line",
  "drawing": "D1",
  "of": "body",
  "view": 1,
  "width": "thick"
}
```

## Result

`drawing`, `view`, `line` (the choice as kept, null after a reset), with `edges` `lines` (each one's); one undo step `Edit line in view 1 of Drawing1` or `Reset line in view 1 of Drawing1` (`Edit lines …`, `Reset lines …` with `edges`; `Hide edge …`, `Show edge …` when edges are given `shown` alone: [Hide one edge of a view](../topics/hide-one-edge-of-a-view.md)); a reset of what has no choice changes nothing

## In the reference

```json
{"cmd": "edit_drawing_line", "drawing": "D1", "view": 1, "body": "F2.b0",
 "edge": "E{F2:end(r{…})|F2:side(c1[c4,c2])}", "width": "thick", "pattern": "phantom"}
```

**The long dash double dotted pattern.** Every pattern choice takes `phantom` (ISO 128 type 05, the phantom line: 12, 1.5, 0.5, 1.5, 0.5, 1.5 mm), the lines and arcs drawn by hand too (`add_drawing_annotation`, `edit_drawing_annotation`; [Lines, arcs, texts, centre patterns and edge extensions](../topics/lines-arcs-texts-centre-patterns-and-edge-extensions.md)), written as `width` and `pattern` in files. Pens of the `drawing` query: `phantom`, `phantom_thick`, `phantom_extra_thick`.

## Also described in

- [Line styles in drawing views](../topics/line-styles-in-drawing-views.md)
- [Hidden lines and center marks in drawing views](../topics/hidden-lines-and-center-marks-in-drawing-views.md)
- [Hide one edge of a view](../topics/hide-one-edge-of-a-view.md)
