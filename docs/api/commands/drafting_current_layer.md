# `drafting_current_layer`

Makes a layer of a drawing's 2D drafting current, the layer new entities are drawn on, in one undo step: a layer by name or handle, or the layer of an entity (of sheet's paper space, else the model space). A frozen layer is refused.

A command of [2D drafting › Layers, line types and the Properties palette › `drafting_current_layer`](../topics/2d-drafting.md#drafting_current_layer). Run as `{"cmd": "drafting_current_layer", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `entity` | string |  |  | no | An entity's handle (hexadecimal digits) |
| `layer` | string |  |  | no | A layer, by name (any case) or handle |
| `sheet` | integer |  |  | no | A sheet (from 0): the entities of its paper space; left out, of the drawing's model space |

## Example

```json
{
  "cmd": "drafting_current_layer",
  "drawing": "D1",
  "layer": "Walls"
}
```

## Result

drawing, layer.

## Refusals and errors

- Refused for a frozen layer.
- A frozen layer is refused.

## In the reference

```json
{"cmd": "drafting_current_layer", "drawing": "D1", "layer": "Walls"}
{"cmd": "drafting_current_layer", "drawing": "D1", "entity": "2A", "sheet": 0}
```

- The layer by name or handle, or an entity's layer (Make Layer of Selection Current; of `sheet`'s paper space, else the model space). Refused for a frozen layer. Answer: `drawing`, `layer`.
