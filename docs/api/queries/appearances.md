# `appearances`

Lists the appearances of the library and of the document with their parameters.

A query of [Appearances](../topics/appearances.md). Asked as `{"query": "appearances", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `ids` |  |  |  | no | (optional: only these appearance ids) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "appearances"
}
```

```json
{
  "ids": [
    "my_red",
    "steel_satin"
  ],
  "query": "appearances"
}
```

## Result

the library's appearances in the application's order, then the document's, each: `id`, `name`, the parameters, `library` (true for the built-in ones), `display_color`, `class`, `bodies`, `faces`, `online_texture` (below)

## In the reference

```json
{"query": "appearances", "ids": ["my_red", "steel_satin"]}
```

## Also described in

- [Files and version history › Comparison of versions](../topics/files-and-version-history.md#comparison-of-versions)
- [Library textures](../topics/library-textures.md)
- [Placing on a hole frame › What a placed part shows](../topics/placing-on-a-hole-frame.md#what-a-placed-part-shows)
- [Import and export › .f3d import with the timeline](../topics/import-and-export.md#f3d-import-with-the-timeline)
- [Import and export › .f3d import with the timeline › Appearances and materials of an .f3d file](../topics/import-and-export.md#appearances-and-materials-of-an-f3d-file)
- [Import and export › FreeCAD import (.FCStd) › FreeCAD components, bodies and colours](../topics/import-and-export.md#freecad-components-bodies-and-colours)
- [Import and export › FreeCAD import (.FCStd) › The FreeCAD import's result](../topics/import-and-export.md#the-freecad-imports-result)
- [Import and export › IFC import](../topics/import-and-export.md#ifc-import)
- [Import and export › .rvt import › The .rvt import's result](../topics/import-and-export.md#the-rvt-imports-result)
- [Import and export › .solidcraft import](../topics/import-and-export.md#solidcraft-import)
- [A part's import of its stored bodies stage by stage; each offset checked once](../topics/a-parts-import-of-its-stored-bodies-stage-by-stage-each-offset-checked-once.md)
- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
- [Appearances](../topics/appearances.md)
- [Appearances › Textures](../topics/appearances.md#textures)
- [Appearances › Texture map sets](../topics/appearances.md#texture-map-sets)
- [Appearances › Built-in wood and panel textures](../topics/appearances.md#built-in-wood-and-panel-textures)
- [Materials](../topics/materials.md)
- [Materials › A body's appearance and its material](../topics/materials.md#a-bodys-appearance-and-its-material)
- [Optimize Design: unused resources](../topics/optimize-design-unused-resources.md)
- [Appearances that follow a feature's faces](../topics/appearances-that-follow-a-features-faces.md)
