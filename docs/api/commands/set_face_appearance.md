# `set_face_appearance`

Sets the appearance of faces of a body.

A command of [Commands › Appearances of faces](../topics/commands.md#appearances-of-faces). Run as `{"cmd": "set_face_appearance", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `faces` | array of string |  |  | yes | The faces' topological names at the marker (F2:side(c1[c4,c2])) |
| `uid` | string |  |  | yes | The body |
| `appearance` | string or null |  |  | no | An appearance's id; null or left out: the faces show the body's again |
| `expression` | string |  |  | no | Instead of appearance: an expression whose text names it, which it then follows (model_reference {"section": "Bindings: values from expressions"}); "" removes it |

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

## Result

undo step `Set Appearance of Face of Body1` / `Set Appearance of 2 Faces of Body1` / `Clear Appearance of Face of Body1` unless nothing changes; faces that are not there and names that are no face names are refused

`expression`: as above, for the faces given

Undo step: `Set Appearance of Face of Body1`

## Refusals and errors

- undo step `Set Appearance of Face of Body1` / `Set Appearance of 2 Faces of Body1` / `Clear Appearance of Face of Body1` unless nothing changes; faces that are not there and names that are no face names are refused

## Also described in

- [Import and export › .f3d import with the timeline › Appearances and materials of the file](../topics/import-and-export.md#appearances-and-materials-of-the-file)
- [Import and export › FreeCAD import (.FCStd)](../topics/import-and-export.md#freecad-import-fcstd)
- [Import and export › Faces coloured on their own in STEP and IGES files](../topics/import-and-export.md#faces-coloured-on-their-own-in-step-and-iges-files)
- [Import and export › Faces coloured on their own in 3MF files](../topics/import-and-export.md#faces-coloured-on-their-own-in-3mf-files)
- [Component libraries › Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)
- [BUILD: timber construction › Library metadata the model reads](../topics/build-timber-construction.md#library-metadata-the-model-reads)
