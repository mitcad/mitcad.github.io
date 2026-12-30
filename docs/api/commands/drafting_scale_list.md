# `drafting_scale_list`

Edits a drawing's scale list in one undo step: the standard list of its measurement back first (reset), then scales added (typed 1:25 or 3/8" = 1'-0") and taken out by name. The current annotation scale is not taken out; objects keep their representations.

A command of [2D drafting › Annotation scaling › `drafting_scale_list`](../topics/2d-drafting.md#drafting_scale_list). Run as `{"cmd": "drafting_scale_list", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `add` | array of string |  |  | no |  |
| `remove` | array of string |  |  | no |  |
| `reset` | boolean |  |  | no | The standard list of the drawing's measurement back first |

## Example

```json
{
  "add": [
    "1:25"
  ],
  "cmd": "drafting_scale_list",
  "drawing": "D1"
}
```

## Result

drawing, scales, current, own_list.

## Refusals and errors

- `reset`: the standard list of the drawing's measurement back first (a file's scale of the same name keeps its `SCALE` object; the others' go); `add`: scales typed `1:25` or `3/8" = 1'-0"`, refused for a name the list has; `remove`: scales by name, refused for the current scale and the last one.

## In the reference

```json
{"cmd": "drafting_scale_list", "drawing": "D1", "add": ["1:25"], "remove": ["1:20"]}
```

- `reset`: the standard list of the drawing's measurement back first (a file's scale of the same name keeps its `SCALE` object; the others' go); `add`: scales typed `1:25` or `3/8" = 1'-0"`, refused for a name the list has; `remove`: scales by name, refused for the current scale and the last one. Objects keep their representations of a scale taken out. One undo step. Answer as `drafting_annotation_scale`.
