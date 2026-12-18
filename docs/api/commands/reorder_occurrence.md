# `reorder_occurrence`

Moves an occurrence (with `with`, several of the same parent, in that order) to a place among the occurrences of its parent: the order the browser and the queries list them in, kept in the design. Nothing is recomputed; placements, joints and the timeline stay. Refused: an index past the end, a parent linked from another file.

A command of [Folders and order of occurrences › The order of occurrences among their siblings](../topics/folders-and-order-of-occurrences.md#the-order-of-occurrences-among-their-siblings). Run as `{"cmd": "reorder_occurrence", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `index` | integer |  |  | yes | Its new place among its parent's occurrences, counted without those moved (0: first) |
| `occurrence` | string |  |  | yes | The occurrence: its uid (O3), name (Bracket:1) or path from the root (O1/O4) |
| `with` | array of string |  | `[]` | no | Other occurrences of the same parent that go after it, in this order |

## Example

```json
{
  "cmd": "reorder_occurrence",
  "index": 0,
  "occurrence": "Arm:2"
}
```

```json
{
  "cmd": "reorder_occurrence",
  "index": 1,
  "occurrence": "O3",
  "with": [
    "O4"
  ]
}
```

## Result

index.

`index` (its place after the move); undo step `Reorder Arm:2` (several: `Reorder 3 Components`) unless the order does not change; nothing recomputed

## Refusals and errors

- Refused: an index past the end, a parent linked from another file.
