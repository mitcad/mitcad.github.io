# `drafting_isolate_layers`

Isolates layers of a drawing's 2D drafting in one undo step: the layers given and those of the entities given on and thawed, every other layer off; the current layer becomes the first of them unless it is one. The states before the first isolation are kept for drafting_unisolate_layers.

A command of [2D drafting › Layers, line types and the Properties palette › `drafting_isolate_layers`](../topics/2d-drafting.md#drafting_isolate_layers). Run as `{"cmd": "drafting_isolate_layers", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `handles` | array of string |  |  | no | And the layers of these entities |
| `layers` | array of string |  |  | no | Layers to keep on, by name or handle |
| `sheet` | integer |  |  | no | A sheet (from 0): the entities of its paper space; left out, of the drawing's model space |

## Example

```json
{
  "cmd": "drafting_isolate_layers",
  "drawing": "D1",
  "layers": [
    "Walls"
  ]
}
```

## Result

drawing, layers (their handles).

## In the reference

```json
{"cmd": "drafting_isolate_layers", "drawing": "D1", "layers": ["Walls"], "handles": ["2A"]}
```

- The layers given and those of the entities given are turned on and thawed, every other layer off; the current layer becomes the first of them unless it is one. A second isolation keeps the first one's states. Answer: `drawing`, `layers` (handles).
