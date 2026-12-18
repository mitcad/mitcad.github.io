# `reopen_comment`

Opens a comment again, with an optional reply saying why.

A command of [Comments](../topics/comments.md). Run as `{"cmd": "reopen_comment", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The comment (C3) |
| `author` | string |  |  | no | Set by MCP to the client's name; a value given is replaced |
| `text` | string |  |  | no | A reply saying why |

## Example

```json
{
  "cmd": "reopen_comment",
  "id": "C1",
  "text": "The wall is still 2 mm"
}
```

## Result

status `open`; undo step `Reopen C1`. An open comment without a `text` changes nothing; with one it gets the reply

## Also described in

- [Editing comments and replies](../topics/editing-comments-and-replies.md)
