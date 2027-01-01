# `pin_todo_to_component`

Makes a to-do about a whole component; retarget_comment makes it about anything else.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "pin_todo_to_component", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The component (C2) |
| `id` | string |  |  | yes | The to-do (C3) |

## Example

```json
{
  "cmd": "pin_todo_to_component",
  "component": "C2",
  "id": "C3"
}
```

## Also described in

- [Comments](../topics/comments.md)
