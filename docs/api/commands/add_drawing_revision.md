# `add_drawing_revision`

Adds a revision to a drawing's revision table.

A command of [Drawing templates and revisions › The component a sheet shows](../topics/drawing-templates-and-revisions.md#the-component-a-sheet-shows). Run as `{"cmd": "add_drawing_revision", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `author` | string |  |  | no | Who made it |
| `date` | string | mm |  | no | YYYY-MM-DD; today when left out |
| `description` | string |  |  | no | What changed |
| `letter` | string |  |  | no | Its letter; the next one when left out |
| `revision` | string |  |  | no | Not given for a new revision (refused) |

## Example

```json
{
  "author": "MK",
  "cmd": "add_drawing_revision",
  "description": "Hole moved",
  "drawing": "D1"
}
```

## Result

`revision`; undo step `Add revision A to Drawing1`

## Refusals and errors

- `drawing`, `description` (needed), `letter` (the one after the latest: A, B, … without I, O, Q, then AA), `date` (`YYYY-MM-DD`; today's), `author`; `revision` is refused
