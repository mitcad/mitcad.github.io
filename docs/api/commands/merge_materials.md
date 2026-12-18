# `merge_materials`

Merges one filament's separate materials into one with variants: the first takes the others.

A command of [A filament's variants per printer and nozzle](../topics/a-filaments-variants-per-printer-and-nozzle.md). Run as `{"cmd": "merge_materials", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `ids` | array of string |  |  | yes | The materials, two or more: the first takes the others |
| `library` | one of `user`, `project` |  |  | no | user or project: that library's items are merged |
| `project` | string |  |  | no | The project's folder, when the design is in one (the project library's place) |

## Example

```json
{
  "cmd": "merge_materials",
  "ids": [
    "custom1",
    "custom2"
  ]
}
```

## Result

id, warnings.

`id` (the first's). In the design the first takes the merged values and the filament's name (unless another material shows it), the others go and the bodies and components that named them name it; one undo step `Merge Materials Shop PLA`. In a library the first item's file takes them (its next version) and the others' files go, one undo step; the design's copies of those that bodies use stay as the design's own. Refused for materials two of which are for any printer. A merged default appearance nothing has is kept (*A library's material* in [A filament's color is its appearance](../topics/a-filaments-colour-is-its-appearance.md)): a material's own color made again, another id named in `warnings`

## Refusals and errors

- Refused for materials two of which are for any printer.

## In the reference

- **Materials kept apart.** Designs and libraries from before have one material per preset ("Shop PLA @Bench X" and "Shop PLA @Bench Y"); they load unchanged, without variants. `slicer_presets`' `merge` lists the target's groups of them (two or more plastics of one filament and colour, one of them for a printer, that can be merged: `[{"name", "items": [{"id", "name"}]}]`), `import_slicer_presets` with `merge_separate` merges them first in the same undo step (`merged` in its answer; `presets` may then be empty), and `merge_materials` merges some by id.

## Also described in

- [A filament's variants per printer and nozzle](../topics/a-filaments-variants-per-printer-and-nozzle.md)
- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
