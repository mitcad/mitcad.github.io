# `rename_page`

Renames a page; every link to it follows in the same undo step.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "rename_page", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The page (N3), as the notebook query lists it |
| `name` | string |  |  | yes | Its new name, not one of another page in its folder |

## Example

```json
{
  "cmd": "rename_page",
  "id": "N1",
  "name": "Load test"
}
```

## Result

changed.

`changed`
