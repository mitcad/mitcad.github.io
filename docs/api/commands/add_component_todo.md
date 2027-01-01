# `add_component_todo`

Adds a to-do about a whole component, on its To-dos page; add_comment adds one about anything else.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "add_component_todo", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The component (C2) |
| `text` | string |  |  | yes | What has to change |
| `attachments` | array of object |  |  | no | Images to attach: a picture of the place or of the result; comment_attachment gives one back |
| `author` | string |  |  | no | Set by MCP to the client's name; a value given is replaced |

## Example

```json
{
  "cmd": "add_component_todo",
  "component": "C2",
  "text": "Make it in one piece"
}
```

## Result

id.

`id` (`C3`)

## Also described in

- [Comments](../topics/comments.md)
