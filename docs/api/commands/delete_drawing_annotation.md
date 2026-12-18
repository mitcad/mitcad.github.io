# `delete_drawing_annotation`

Deletes annotations (one, or several at once).

A command of [Annotations on drawing views](../topics/annotations-on-drawing-views.md). Run as `{"cmd": "delete_drawing_annotation", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `annotation` | integer |  |  | no | One annotation by its id |
| `annotations` | array of integer |  |  | no | Instead of annotation: several by their ids |

## Example

```json
{
  "annotation": 3,
  "cmd": "delete_drawing_annotation",
  "drawing": "D1"
}
```

```json
{
  "annotations": [
    3,
    4
  ],
  "cmd": "delete_drawing_annotation",
  "drawing": "D1"
}
```

## Result

`deleted`; undo step `Delete annotation 3 of Drawing1`

## Also described in

- [Lines and arcs that follow their snaps, and Hatch](../topics/lines-and-arcs-that-follow-their-snaps-and-hatch.md)
- [Surface finish symbols on an edge's extension line, square to their edge and on the sheet](../topics/surface-finish-symbols-on-an-edges-extension-line-square-to-their-edge-and-on-the-sheet.md)
- [Drawing defaults, sketches, patterns and turned views](../topics/drawing-defaults-sketches-patterns-and-turned-views.md)
