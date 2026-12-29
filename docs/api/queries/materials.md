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

the built-in materials the design does not replace, in their order, then the design's: the fields above, `built_in`, `replaces_built_in` (a design's material with a built-in's id), `class` (its own or worked out, as in `library_items`), `class_fixed` (true when print settings make it an FDM plastic), `display_color` (its appearance's), `appearances` (every one it offers, its default first; the default alone without a list, none without an appearance), `bodies` (uids of bodies that name it), `components` (whose default it is) and `component_appearances` (`{"C2": "plastic_black"}`: the components that chose one of its appearances)

## Also described in

- [Import and export › USDZ](../topics/import-and-export.md#usdz)
- [Import and export › .f3d import with the timeline › Appearances and materials of an .f3d file](../topics/import-and-export.md#appearances-and-materials-of-an-f3d-file)
- [Import and export › .rvt import › The .rvt import's result](../topics/import-and-export.md#the-rvt-imports-result)
- [Import and export › .solidcraft import](../topics/import-and-export.md#solidcraft-import)
- [Import and export › glTF import](../topics/import-and-export.md#gltf-import)
- [Print profiles › Import from a slicer](../topics/print-profiles.md#import-from-a-slicer)
- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
- [Print jobs: geometry only or a print project](../topics/print-jobs-geometry-only-or-a-print-project.md)
- [Piping](../topics/piping.md)
- [Material properties](../topics/material-properties.md)
- [What a material cuts like](../topics/what-a-material-cuts-like.md)
- [Simulation studies: a component placed more than once](../topics/simulation-studies-a-component-placed-more-than-once.md)
- [Simulation studies](../topics/simulation-studies.md)
- [Simulation studies: the material each study uses for a body](../topics/simulation-studies-the-material-each-study-uses-for-a-body.md)
- [Simulation studies: print strength](../topics/simulation-studies-print-strength.md)
- [Simulation studies: bodies taken off a study](../topics/simulation-studies-bodies-taken-off-a-study.md)
