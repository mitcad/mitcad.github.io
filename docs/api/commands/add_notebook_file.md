# `add_notebook_file`

Keeps a picture or another file with the pages, which show or link it by its name; edit_page's files does both in one step.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "add_notebook_file", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `data` | string |  |  | yes | The file's bytes in base64: a PNG or JPEG of at most 4 MB, another file of at most 32 MB |
| `name` | string |  |  | yes | The file's name (datasheet.pdf) |

## Example

```json
{
  "cmd": "add_notebook_file",
  "data": "SGVsbG8=",
  "name": "note.txt"
}
```

## Result

name.

`name`
