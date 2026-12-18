# `delete_drawing_annotation`

Deletes annotations (one, or several at once).

A command of [Drawing annotations' commands and queries › `delete_drawing_annotation`](../topics/drawing-annotations-commands-and-queries.md#delete_drawing_annotation). Run as `{"cmd": "delete_drawing_annotation", …}`.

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

- [Lines, arcs, texts, centre patterns and edge extensions › Lines, arcs and texts outside the model](../topics/lines-arcs-texts-centre-patterns-and-edge-extensions.md#lines-arcs-and-texts-outside-the-model)
- [Annotations on drawing views](../topics/annotations-on-drawing-views.md)
- [Annotations on drawing views › Leaders and symbols](../topics/annotations-on-drawing-views.md#leaders-and-symbols)
- [Annotations on drawing views › Lines, arcs, texts, rectangles and hatches](../topics/annotations-on-drawing-views.md#lines-arcs-texts-rectangles-and-hatches)
