# `edit_drawing_revision`

Changes a revision; what is given changes.

A command of [Drawing templates and revisions › The component a sheet shows](../topics/drawing-templates-and-revisions.md#the-component-a-sheet-shows). Run as `{"cmd": "edit_drawing_revision", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `author` | string |  |  | no | Who made it |
| `date` | string | mm |  | no | YYYY-MM-DD; today when cleared |
| `description` | string |  |  | no | What changed |
| `letter` | string |  |  | no | Its new letter |
| `revision` | string |  |  | no | The revision edited, by its letter |

## Example

```json
{
  "cmd": "edit_drawing_revision",
  "description": "Hole moved 5 mm",
  "drawing": "D1",
  "revision": "A"
}
```

## Result

undo step `Edit revision A of Drawing1`
