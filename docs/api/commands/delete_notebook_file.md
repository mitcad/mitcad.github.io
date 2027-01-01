# `delete_notebook_file`

Takes a picture or a file out of the design; links to it are broken.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "delete_notebook_file", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The file's name |

## Example

```json
{
  "cmd": "delete_notebook_file",
  "name": "note.txt"
}
```

## Result

`name`
