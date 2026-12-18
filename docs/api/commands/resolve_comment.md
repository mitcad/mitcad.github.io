# `resolve_comment`

Resolves a comment (from open or addressed).

A command of [Comments](../topics/comments.md). Run as `{"cmd": "resolve_comment", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The comment (C3) |

- Refused for an MCP client unless Preferences › AI Assistants › Agents may resolve comments is on; mark a comment done with address_comment instead.

## Example

```json
{
  "cmd": "resolve_comment",
  "id": "C1"
}
```

## Result

status `resolved` (from open or addressed); undo step `Resolve C1`, none when resolved already. An MCP client's is refused unless *Preferences › AI Assistants › Agents may resolve comments* is on (the MCP layer's check; the model does not know who calls)

## Refusals and errors

- An MCP client's is refused unless *Preferences › AI Assistants › Agents may resolve comments* is on (the MCP layer's check; the model does not know who calls)
