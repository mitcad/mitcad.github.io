# `materials`

Lists the materials: the built-in ones the design does not replace, then the design's own, with their fields.

A query of [Materials](../topics/materials.md). Asked as `{"query": "materials", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "materials"
}
```

## Result

the built-in materials the design does not replace, in their order, then the design's: the fields above, `built_in`, `replaces_built_in` (a design's material with a built-in's id), `class` (its own or worked out, as in `library_items`), `class_fixed` (true when print settings make it an FDM plastic), `display_color` (its appearance's), `bodies` (uids of bodies that name it) and `components` (whose default it is)

## Also described in

- [Import and export › USDZ](../topics/import-and-export.md#usdz)
- [Import and export › .f3d import with the timeline › Appearances and materials of the file](../topics/import-and-export.md#appearances-and-materials-of-the-file)
- [Import and export › .rvt import](../topics/import-and-export.md#rvt-import)
- [Import and export › .solidcraft import](../topics/import-and-export.md#solidcraft-import)
- [Import and export › glTF import](../topics/import-and-export.md#gltf-import)
- [Print profiles](../topics/print-profiles.md)
- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
- [Material properties](../topics/material-properties.md)
- [Print jobs: geometry only or a print project](../topics/print-jobs-geometry-only-or-a-print-project.md)
