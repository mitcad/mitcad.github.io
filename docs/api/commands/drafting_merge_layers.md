# `drafting_merge_layers`

Merges layers of a drawing's 2D drafting into another in one undo step: their entities of every space and block move to into and the layers are deleted; a merged current layer makes into current. Layer 0, Defpoints, a layer an external reference brings and into itself are refused.

A command of [2D drafting › Layer delete, merge and states › `drafting_merge_layers`](../topics/2d-drafting.md#drafting_merge_layers). Run as `{"cmd": "drafting_merge_layers", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `into` | string |  |  | yes | The layer their entities move to, by name or handle |
| `layers` | array of string |  |  | yes | The layers merged away, by name or handle |

## Example

```json
{
  "cmd": "drafting_merge_layers",
  "drawing": "D1",
  "into": "Walls",
  "layers": [
    "Walls-old",
    "Walls-new"
  ]
}
```

## Result

drawing, layers (the names merged), into, entities, current (into became current), message.

## Refusals and errors

- Moves the entities of `layers` (in every space and block) to the layer `into` and deletes `layers`, as a delete above forgets them; a merged current layer makes `into` current (refused when `into` is frozen).
- Refused: layer `0`, `Defpoints`, a reference's layer, `into` among `layers`.
- Layer 0, Defpoints, a layer an external reference brings and into itself are refused.

## In the reference

```json
{"cmd": "drafting_merge_layers", "drawing": "D1",
 "layers": ["Walls-old", "Walls-new"], "into": "Walls"}
```

Moves the entities of `layers` (in every space and block) to the layer `into` and deletes `layers`, as a delete above forgets them; a merged current layer makes `into` current (refused when `into` is frozen). Refused: layer `0`, `Defpoints`, a reference's layer, `into` among `layers`. Answer: `drawing`, `layers`, `into`, `entities`, `current` (`into` became current), `message`. Undo label `Merge layers into Walls of Drawing1`.
