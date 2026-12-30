# `drafting_viewport_layers`

Freezes or thaws layers in one model space viewport only, in one undo step: its view's frozen_layers.

A command of [2D drafting › Layers, line types and the Properties palette › `drafting_viewport_layers`](../topics/2d-drafting.md#drafting_viewport_layers). Run as `{"cmd": "drafting_viewport_layers", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `view` | integer |  |  | yes | The model space viewport's view id |
| `freeze` | array of string |  |  | no | Layers to freeze in it, by name or handle |
| `thaw` | array of string |  |  | no | Layers to thaw in it, by name or handle |

## Example

```json
{
  "cmd": "drafting_viewport_layers",
  "drawing": "D1",
  "freeze": [
    "Walls"
  ],
  "view": 1
}
```

## Result

drawing, view, frozen_layers.

## In the reference

```json
{"cmd": "drafting_viewport_layers", "drawing": "D1", "view": 3,
 "freeze": ["Walls"], "thaw": ["Grid"]}
```

- Freezes and thaws layers (by name or handle) in one model space viewport only: its view's `frozen_layers`. Answer: `drawing`, `view`, `frozen_layers`.

## Also described in

- [2D drafting: the model space on a sheet](../topics/2d-drafting-the-model-space-on-a-sheet.md)
- [2D drafting: details of a model space view](../topics/2d-drafting-details-of-a-model-space-view.md)
