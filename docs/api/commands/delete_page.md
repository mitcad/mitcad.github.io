# `delete_page`

Deletes a page. An agent's deletion moves its to-dos to the To-dos page.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "delete_page", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The page (N3), as the notebook query lists it |
| `author` | string |  |  | no | Set by MCP to the client's name; a value given is replaced |

## Example

```json
{
  "cmd": "delete_page",
  "id": "N3"
}
```
