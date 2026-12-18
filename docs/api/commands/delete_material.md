# `delete_material`

Deletes the design's material (or, with library, that library's item).

A command of [Materials](../topics/materials.md). Run as `{"cmd": "delete_material", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The material |
| `library` | one of `user`, `project` |  |  | no | user or project: that library's item is deleted |
| `project` | string |  |  | no | The project's folder, when the design is in one (the project library's place) |

## Example

```json
{
  "cmd": "delete_material",
  "id": "custom1"
}
```

## Result

bodies and components that named it (with library: path, kept, removed).

`bodies` and `components` that named it: they use the built-in of the same id when the deleted one took its place, else none of their own; undo step `Delete Material Acme PETG`

`path` (removed), `kept` (the design's copies that stay, its own unsaved items now), `removed` (unused copies taken out); one undo step with the file

## In the reference

- **Deleted from its library.** `delete_material` and `delete_print_profile` with `library` remove the item's file. A design copy that bodies or components use (a material) or an owner chose (a profile) stays as the design's own unsaved item (its `origin` goes); an unused copy goes. The file and the design are one undo step: undo brings the file back.

## Also described in

- [Print profiles](../topics/print-profiles.md)
- [Purge volumes](../topics/purge-volumes.md)
