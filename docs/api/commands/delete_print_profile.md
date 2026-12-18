# `delete_print_profile`

Deletes the design's profile (or, with library, that library's item).

A command of [Print profiles](../topics/print-profiles.md). Run as `{"cmd": "delete_print_profile", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The profile |
| `kind` | one of `printer`, `process` |  |  | no | With library: which, when the library has a printer and a process of the id |
| `library` | one of `user`, `project` |  |  | no | user or project: that library's item is deleted |
| `project` | string |  |  | no | The project's folder, when the design is in one (the project library's place) |

## Example

```json
{
  "cmd": "delete_print_profile",
  "id": "process1"
}
```

## Result

owners (the components, occurrences and bodies that chose it; with library: path, kept, removed).

`owners`: the components, occurrences and bodies that chose it, which no longer do; undo step `Delete Profile Bench printer`

`path` (removed), `kept` (the design's copies that stay, its own unsaved items now), `removed` (unused copies taken out); one undo step with the file

## In the reference

- **Deleted from its library.** `delete_material` and `delete_print_profile` with `library` remove the item's file. A design copy that bodies or components use (a material) or an owner chose (a profile) stays as the design's own unsaved item (its `origin` goes); an unused copy goes. The file and the design are one undo step: undo brings the file back.

## Also described in

- [Print profiles](../topics/print-profiles.md)
