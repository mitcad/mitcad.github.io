# `drafting_match_layer`

Layer Match: moves entities of a drawing's model space, or with sheet of that sheet's paper space, onto a layer given by name or handle, or onto another entity's layer, in one undo step. Entities on a locked layer are refused.

A command of [2D drafting › Layers, line types and the Properties palette › `drafting_match_layer`](../topics/2d-drafting.md#drafting_match_layer). Run as `{"cmd": "drafting_match_layer", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `handles` | array of string |  |  | yes | Entities' handles (hexadecimal digits) |
| `entity` | string |  |  | no | An entity's handle (hexadecimal digits) |
| `layer` | string |  |  | no | A layer, by name (any case) or handle |
| `sheet` | integer |  |  | no | A sheet (from 0): the entities of its paper space; left out, of the drawing's model space |

## Example

```json
{
  "cmd": "drafting_match_layer",
  "drawing": "D1",
  "handles": [
    "2A"
  ],
  "layer": "Walls"
}
```

## Result

drawing, layer, handles.

## Refusals and errors

- Entities on a locked layer are refused.

## In the reference

```json
{"cmd": "drafting_match_layer", "drawing": "D1", "handles": ["2B", "2C"], "entity": "2A"}
```

- Layer Match: the entities onto a `layer` (by name or handle) or onto another `entity`'s layer, of `sheet`'s paper space or the model space. Answer: `drawing`, `layer`, `handles`.
