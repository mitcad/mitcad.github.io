# `drafting_add_layer`

Adds a layer to a drawing's 2D drafting, white, continuous, the default line weight, on, thawed, unlocked, plotted, in one undo step. A name is refused when empty, longer than 255 letters, with one of < > / \ " : ; ? * | , = ` or another layer's (without case).

A command of [2D drafting › Layers, line types and the Properties palette › `drafting_add_layer`](../topics/2d-drafting.md#drafting_add_layer). Run as `{"cmd": "drafting_add_layer", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `current` | boolean |  |  | no | Make it the current layer |
| `name` | string |  |  | no | Its name; left out, the next free LayerN |

## Example

```json
{
  "cmd": "drafting_add_layer",
  "current": true,
  "drawing": "D1",
  "name": "Walls"
}
```

## Result

drawing, layer (its handle), name.

## Refusals and errors

- A name is refused when empty, longer than 255 letters, with one of < > / \ " : ; ?

## In the reference

```json
{"cmd": "drafting_add_layer", "drawing": "D1", "name": "Walls", "current": true}
```

- `name` left out: the next free `LayerN`. `current`: make it current.
- One undo step, `Add layer Walls to Drawing1`. Answer: `drawing`, `layer` (its handle), `name`.
