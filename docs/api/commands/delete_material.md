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

`bodies` and `components` that named it: they use the built-in of the same id when the deleted one took its place, else none of their own; its hand-set purge volumes go with it ([Purge volumes](../topics/purge-volumes.md)); undo step `Delete Material Acme PETG`. With `library`: `path` (removed), `kept` (the design's copies that stay, its own unsaved items from then on: those bodies or components use), `removed` (unused copies taken out); one undo step with the file

## Also described in

- [Purge volumes](../topics/purge-volumes.md)
- [Optimize Design: unused resources](../topics/optimize-design-unused-resources.md)
