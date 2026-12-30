# `drafting_delete_layers`

Deletes layers of a drawing's 2D drafting in one undo step. Layers without entities go at once; layers with entities (in any space or block) only with entities: move (to the layer to, layer 0 when left out) or erase, else refused saying how many entities they have. Layer 0, Defpoints, the current layer and a layer an external reference brings are refused. Saved layer states, viewports, Unisolate and Layer Previous forget a deleted layer.

A command of [2D drafting › Layer delete, merge and states › `drafting_delete_layers`](../topics/2d-drafting.md#drafting_delete_layers). Run as `{"cmd": "drafting_delete_layers", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `layers` | array of string |  |  | yes | The layers, by name or handle |
| `entities` | one of `move`, `erase` |  |  | no | What becomes of their entities: moved to the layer to, or erased with the layers |
| `to` | string |  |  | no | With entities move: the layer they move to, by name or handle; left out, layer 0 |

## Example

```json
{
  "cmd": "drafting_delete_layers",
  "drawing": "D1",
  "entities": "move",
  "layers": [
    "Old"
  ],
  "to": "Walls"
}
```

## Result

drawing, layers (the names deleted), entities (how many moved or erased), message.

## Refusals and errors

- Layers without entities go at once; layers with entities (in any space or block) only with `entities`: `move` (to the layer `to`, layer `0` when left out) or `erase` (erased with them), else refused in words with their number (`The layer has 2 entities: move them to another layer or erase them with it.`).
- Refused too, nothing changed: layer `0`, `Defpoints`, the current layer, a layer an external reference brings (`site|Walls`), `to` among the layers deleted.
- Layers without entities go at once; layers with entities (in any space or block) only with entities: move (to the layer to, layer 0 when left out) or erase, else refused saying how many entities they have.
- Layer 0, Defpoints, the current layer and a layer an external reference brings are refused.

## In the reference

```json
{"cmd": "drafting_delete_layers", "drawing": "D1", "layers": ["Old"],
 "entities": "move", "to": "Walls"}
```

Deletes `layers`. Layers without entities go at once; layers with entities (in any space or block) only with `entities`: `move` (to the layer `to`, layer `0` when left out) or `erase` (erased with them), else refused in words with their number (`The layer has 2 entities: move them to another layer or erase them with it.`). Refused too, nothing changed: layer `0`, `Defpoints`, the current layer, a layer an external reference brings (`site|Walls`), `to` among the layers deleted. The model space viewports' frozen layers, Unisolate, Layer Previous and the saved layer states forget a deleted layer. Answer: `drawing`, `layers` (the names deleted), `entities` (how many moved or erased), `message` (in words: `Deleted layer “Old” and moved 2 entities to layer “Walls”.`). Undo label `Delete layer Old of Drawing1`.
