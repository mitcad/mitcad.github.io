# `remove_accepted_overlap`

Accepts overlaps no more: the interference query lists them under pairs again. Those accepted in a linked design are changed there. One undo step.

A command of [Accepted overlaps](../topics/accepted-overlaps.md). Run as `{"cmd": "remove_accepted_overlap", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `ids` | array of integer |  |  | yes | Their ids in the interference query's accepted |

## Example

```json
{
  "cmd": "remove_accepted_overlap",
  "ids": [
    1
  ]
}
```

## Result

none; undo step `Stop Accepting Overlap` / `Stop Accepting 3 Overlaps`
