# `move_page`

Moves a page to a folder and a place in the list.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "move_page", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The page (N3), as the notebook query lists it |
| `before` | string |  |  | no | The page it goes before (N2); left out: the last |
| `folder` | string |  |  | no | The folder's path, "" the top; left out: it stays |

## Example

```json
{
  "before": "N1",
  "cmd": "move_page",
  "folder": "Tests",
  "id": "N3"
}
```

## Result

changed.

`changed`
