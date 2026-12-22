# `set_face_appearance`

Sets the appearance of faces of a body.

A command of [Appearances › Appearances of faces](../topics/appearances.md#appearances-of-faces). Run as `{"cmd": "set_face_appearance", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `faces` | array of string |  |  | yes | The faces' topological names at the marker (F2:side(c1[c4,c2])) |
| `uid` | string |  |  | yes | The body |
| `appearance` | string or null |  |  | no | An appearance's id; null or left out: the faces show the body's again (and lose their filament material) |
| `expression` | string |  |  | no | Instead of appearance: an expression whose text names it, which it then follows (model_reference {"section": "Bindings: values from expressions"}); "" removes it |
| `filament_material` | string or null |  |  | no | The material the faces print in, in their appearance's colour, in a slicer's project (a material id, given with appearance); null: the body's material again; left out: each face keeps its own. The bodies query lists it in face_appearances |

## Example

```json
{
  "appearance": "paint_red",
  "cmd": "set_face_appearance",
  "faces": [
    "F2:top"
  ],
  "uid": "F2.b0"
}
```

```json
{
  "appearance": "pla_yellow",
  "cmd": "set_face_appearance",
  "faces": [
    "F2:top"
  ],
  "filament_material": "pla_translucent",
  "uid": "F2.b0"
}
```

## Result

undo step `Set Appearance of Face of Body1` / `Set Appearance of 2 Faces of Body1` / `Clear Appearance of Face of Body1` unless nothing changes; faces that are not there and names that are no face names are refused

## Refusals and errors

- undo step `Set Appearance of Face of Body1` / `Set Appearance of 2 Faces of Body1` / `Clear Appearance of Face of Body1` unless nothing changes; faces that are not there and names that are no face names are refused

## Also described in

- [Bindings: values from expressions](../topics/bindings-values-from-expressions.md)
- [Faces that keep their tools' appearances](../topics/faces-that-keep-their-tools-appearances.md)
- [Component libraries › Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)
- [Import and export › Colours of STEP and IGES files › Body and face colours on import](../topics/import-and-export.md#body-and-face-colours-on-import)
- [Import and export › 3MF › Faces coloured on their own in 3MF files](../topics/import-and-export.md#faces-coloured-on-their-own-in-3mf-files)
- [Import and export › .f3d import with the timeline › Appearances and materials of an .f3d file](../topics/import-and-export.md#appearances-and-materials-of-an-f3d-file)
- [Import and export › FreeCAD import (.FCStd) › FreeCAD components, bodies and colours](../topics/import-and-export.md#freecad-components-bodies-and-colours)
- [BUILD: timber construction › Library metadata the model reads](../topics/build-timber-construction.md#library-metadata-the-model-reads)
- [Appearances that follow a feature's faces › Filament materials of single faces](../topics/appearances-that-follow-a-features-faces.md#filament-materials-of-single-faces)
