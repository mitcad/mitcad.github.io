# `delete_drawing_revision`

Deletes a revision.

A command of [Drawing templates and revisions › The component a sheet shows](../topics/drawing-templates-and-revisions.md#the-component-a-sheet-shows). Run as `{"cmd": "delete_drawing_revision", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `revision` | string |  |  | yes | The revision by its letter |

## Example

```json
{
  "cmd": "delete_drawing_revision",
  "drawing": "D1",
  "revision": "A"
}
```

## Result

undo step `Delete revision A of Drawing1`
