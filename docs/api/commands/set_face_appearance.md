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
| `filament_material` | string or null |  |  | no | The material the faces print in, in their appearance's color, in a slicer's project (a material id, given with appearance); null: the body's material again; left out: each face keeps its own. The bodies query lists it in face_appearances |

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

undo step `Set Appearance of Face of Body1` / `Set Appearance of 2 Faces of Body1` / `Clear Appearance of Face of Body1` unless nothing changes; faces that are not there, names that are no face names and a name an appearance was assigned by that finds several faces now are refused

## Refusals and errors

- Where the name assigned finds several faces (a sketch edit that cuts the side face in two), `set_face_appearance` refuses that name; one of the faces by the name it has now changes alone, and the others keep the appearance, listed by the names they have now.
- undo step `Set Appearance of Face of Body1` / `Set Appearance of 2 Faces of Body1` / `Clear Appearance of Face of Body1` unless nothing changes; faces that are not there, names that are no face names and a name an appearance was assigned by that finds several faces now are refused

## In the reference

- A renamed face is changed and cleared by either name, the one its appearance was assigned by (`face`) or the one it has now (`faces`): the one entry it shows changes or goes, with its filament material and its expression. Where the name assigned finds several faces (a sketch edit that cuts the side face in two), `set_face_appearance` refuses that name; one of the faces by the name it has now changes alone, and the others keep the appearance, listed by the names they have now.
- The wall of a hole that an ordinary feature cut into a sheet has two names ([Names after a sketch change](../topics/identities-and-names.md#names-after-a-sketch-change)). Its appearance is kept by the cut's own, `F5:side(c1)`, whichever name `set_face_appearance` is given, so `face` can differ from the name given; `faces` has the name the wall has at the marker. The appearance stays when a Sheet Cut comes, is suppressed or is deleted, and either name changes or clears it. The filament material, the print appearance, the print bed face, support regions and an appearance that follows the cut's faces (`set_feature_appearance`) find the wall the same way.

## Also described in

- [Bindings: values from expressions](../topics/bindings-values-from-expressions.md)
- [Faces keeping tool appearances](../topics/faces-keeping-tool-appearances.md)
- [Component libraries › Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)
- [Import and export › Colours of STEP and IGES files › Body and face colours on import](../topics/import-and-export.md#body-and-face-colours-on-import)
- [Import and export › 3MF › Faces coloured on their own in 3MF files](../topics/import-and-export.md#faces-coloured-on-their-own-in-3mf-files)
- [Import and export › .f3d import with the timeline › Appearances and materials of an .f3d file](../topics/import-and-export.md#appearances-and-materials-of-an-f3d-file)
- [Import and export › FreeCAD import (.FCStd) › FreeCAD components, bodies and colours](../topics/import-and-export.md#freecad-components-bodies-and-colours)
- [BUILD: timber construction › Library metadata the model reads](../topics/build-timber-construction.md#library-metadata-the-model-reads)
- [Appearances › Appearances of faces](../topics/appearances.md#appearances-of-faces)
- [Appearances that follow a feature's faces › Filament materials of single faces](../topics/appearances-that-follow-a-features-faces.md#filament-materials-of-single-faces)
