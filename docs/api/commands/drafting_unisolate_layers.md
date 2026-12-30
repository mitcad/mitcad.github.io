# `drafting_unisolate_layers`

Gives a drawing's layers back the states they had before drafting_isolate_layers, in one undo step; refused when no layers are isolated.

A command of [2D drafting › Layers, line types and the Properties palette › `drafting_unisolate_layers`](../topics/2d-drafting.md#drafting_unisolate_layers). Run as `{"cmd": "drafting_unisolate_layers", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |

## Example

```json
{
  "cmd": "drafting_unisolate_layers",
  "drawing": "D1"
}
```

## Result

drawing.

## Refusals and errors

- Gives the layers the states they had before the first isolation and the current layer back; refused when none are isolated.
- Gives a drawing's layers back the states they had before drafting_isolate_layers, in one undo step; refused when no layers are isolated.

## In the reference

```json
{"cmd": "drafting_unisolate_layers", "drawing": "D1"}
```

- Gives the layers the states they had before the first isolation and the current layer back; refused when none are isolated.
