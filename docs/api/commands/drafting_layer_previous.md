# `drafting_layer_previous`

Layer Previous: gives a drawing's layers back the states (on, frozen, locked, plot, color, line type, line weight) and the current layer they had before the last change of their states in this session, in one undo step; names and new layers stay.

A command of [2D drafting › Layers, line types and the Properties palette › `drafting_layer_previous`](../topics/2d-drafting.md#drafting_layer_previous). Run as `{"cmd": "drafting_layer_previous", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |

## Example

```json
{
  "cmd": "drafting_layer_previous",
  "drawing": "D1"
}
```

## Result

drawing, previous (how many more steps back there are).

## In the reference

```json
{"cmd": "drafting_layer_previous", "drawing": "D1"}
```

- Gives the layers back their states (on, frozen, locked, plot, color, line type, line weight) and the current layer as they were before the last change of states; names and new layers stay. Answer: `drawing`, `previous` (how many more steps back there are).

## Also described in

- [2D drafting › Layer delete, merge and states › `drafting_layer_state`](../topics/2d-drafting.md#drafting_layer_state)
- [2D drafting › Layer delete, merge and states › `drafting_all_layers`](../topics/2d-drafting.md#drafting_all_layers)
