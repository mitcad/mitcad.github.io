# `delete_comment`

Deletes a comment; its id is not given again.

A command of [Comments](../topics/comments.md). Run as `{"cmd": "delete_comment", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The comment (C3) |

## Example

```json
{
  "cmd": "delete_comment",
  "id": "C1"
}
```

## Result

undo step `Delete Comment C1`; its id is not given again
