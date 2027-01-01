# `delete_page_folder`

Deletes a folder with its pages. An agent's deletion moves their to-dos to the To-dos page.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "delete_page_folder", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `path` | string |  |  | yes | The folder's path (Tests/Loads) |
| `author` | string |  |  | no | Set by MCP to the client's name; a value given is replaced |
| `component` | string |  |  | no | The component whose Notebook it is (C2); left out: the root's |

## Example

```json
{
  "cmd": "delete_page_folder",
  "path": "Tests"
}
```

## Result

`changed`
