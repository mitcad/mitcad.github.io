# `edit_drawing_body_edges`

Hidden and tangent edges per body in a view: whether the hidden lines and the tangent lines of a body, or of every body an occurrence places, are drawn, whatever the view's Hidden Edges and Tangent Edges say. A body's choice wins over its occurrence's; an occurrence's replaces the same choices within it. A field given as null follows the view again; reset removes the choice (an occurrence's with those within it). Every body the view shows still hides the others' lines. A base view, or a view with a style of its own; projected, section and detail views that take their parent's style take its choices. A section draws no hidden lines. One undo step.

A command of [Lines of a view › Hidden and tangent edges per body](../topics/lines-of-a-view.md#hidden-and-tangent-edges-per-body). Run as `{"cmd": "edit_drawing_body_edges", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `view` | integer |  |  | yes | The view by its id in the drawing (the drawing query lists them) |
| `body` | string |  |  | no | The body (F2.b0) |
| `hidden` | boolean or null |  |  | no | True: its hidden lines drawn; false: not; null: as the view's Hidden Edges; null sets it back to its default |
| `occurrence` | string |  |  | no | The occurrence path that places the body (O1/O4); alone, every body it places |
| `reset` | boolean |  | `false` | no | The view's own Hidden Edges and Tangent Edges again: the choice removed |
| `tangent` | boolean or null |  |  | no | True: its tangent lines drawn; false: not; null: as the view's Tangent Edges; null sets it back to its default |

## Example

```json
{
  "body": "F6.b0",
  "cmd": "edit_drawing_body_edges",
  "drawing": "D1",
  "hidden": true,
  "occurrence": "O2",
  "view": 1
}
```

```json
{
  "cmd": "edit_drawing_body_edges",
  "drawing": "D1",
  "occurrence": "O3",
  "tangent": false,
  "view": 1
}
```

## Result

drawing, view, body_edges (the view's choices).

`drawing`, `view`, `body_edges` (the view's choices as kept); undo step `Edit hidden and tangent edges in view 1 of Drawing1` or `Use view style in view 1 of Drawing1`; nothing changed, no step

## In the reference

```json
{"cmd": "edit_drawing_body_edges", "drawing": "D1", "view": 1, "body": "F6.b0", "occurrence": "O2", "hidden": true}
→ {"drawing": "D1", "view": 1, "body_edges": [{"body": "F6.b0", "occurrence": "O2", "hidden": true}]}
{"cmd": "edit_drawing_body_edges", "drawing": "D1", "view": 1, "occurrence": "O3", "tangent": false}
{"cmd": "edit_drawing_body_edges", "drawing": "D1", "view": 1, "body": "F6.b0", "occurrence": "O2", "hidden": null}
{"cmd": "edit_drawing_body_edges", "drawing": "D1", "view": 1, "occurrence": "O3", "reset": true}
```

## Also described in

- [Lines of a view › Hidden and tangent edges per body](../topics/lines-of-a-view.md#hidden-and-tangent-edges-per-body)
