# `rename_page_folder`

Renames or moves a folder with its pages.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "rename_page_folder", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `path` | string |  |  | yes | The folder's path (Tests/Loads) |
| `to` | string |  |  | yes | Its new path |
| `component` | string |  |  | no | The component whose Notebook it is (C2); left out: the root's |

## Example

```json
{
  "cmd": "rename_page_folder",
  "path": "Tests",
  "to": "Load tests"
}
```

## Result

changed.

`changed`
