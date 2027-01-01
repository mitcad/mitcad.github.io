# `add_page_folder`

Makes a folder for pages.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "add_page_folder", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `path` | string |  |  | yes | The folder's path (Tests/Loads) |
| `component` | string |  |  | no | The component whose Notebook it is (C2); left out: the root's |

## Example

```json
{
  "cmd": "add_page_folder",
  "path": "Tests/Loads"
}
```

## Result

changed.

`changed`
