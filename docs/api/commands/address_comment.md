# `address_comment`

Marks an open comment addressed, saying what was done; put it in the same model_command array as the change. Resolving is left to the user.

A command of [Comments](../topics/comments.md). Run as `{"cmd": "address_comment", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The comment (C3) |
| `resolution` | string |  |  | yes | What was done, briefly |
| `author` | string |  |  | no | Set by MCP to the client's name; a value given is replaced |

## Example

```json
{
  "cmd": "address_comment",
  "id": "C3",
  "resolution": "Made the hole an M6 thread"
}
```

## Result

status `addressed` with its `resolution` and `addressed_by`; undo step `Address C1`, none when it is addressed so already. A resolved comment is refused (`C1 is resolved: reopen it first`)

## Refusals and errors

- A resolved comment is refused (`C1 is resolved: reopen it first`)

## In the reference

**Arrays.** Several commands in one array are each their own step, as any array's; MCP's `model_command` merges an array's steps into one (`merge_undo`), so an agent's model change and its `address_comment` in one array undo and redo together.

## Also described in

- [Comments](../topics/comments.md)
