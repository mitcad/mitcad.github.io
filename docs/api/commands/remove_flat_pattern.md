# `remove_flat_pattern`

Removes a body's Flat Pattern.

A command of [Commands › remove_flat_pattern](../topics/commands.md#remove_flat_pattern). Run as `{"cmd": "remove_flat_pattern", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` | string |  |  | yes | The sheet-metal body (its uid, F2.b0) |

## Example

```json
{
  "body": "F3.b0",
  "cmd": "remove_flat_pattern"
}
```

## Refusals and errors

- A body without an item is refused in words, the body named as the browser names it (`Bracket has no Flat Pattern`).

## In the reference

Removes a sheet-metal body's Flat Pattern item; the body then develops with the settings a new item would get. An MCP model command.

```json
{"cmd": "remove_flat_pattern","body":"F3.b0"}
```

One undo step that recomputes nothing. A body without an item is refused in words, the body named as the browser names it (`Bracket has no Flat Pattern`).
