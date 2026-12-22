# Appearances that follow a feature's faces

An appearance can follow the faces a feature makes or changes, instead of faces picked one by one ([Appearances of faces](../topics/appearances.md#appearances-of-faces)): the lettering of an Emboss, the rounds of a Fillet, the faces a Move Face moved. The design keeps the feature and the appearance; the faces are found again at the timeline marker whenever they are read, so after an edit the faces the feature makes now show it and the faces it no longer makes show what they would without it, also when the number of faces stays the same.

| Command | Fields | Result |
|---|---|---|
| `set_feature_appearance` | `features` (feature uids), `appearance` (an id, or null: the link goes, Default) | undo step `Set Appearance of Emboss1` / `Set Appearance of 2 Features` / `Clear Appearance of Emboss1` unless nothing changes; a feature that is not there, or with an appearance one without faces at the marker, is refused |

| Query | Fields | Result |
|---|---|---|
| `feature_faces` | `uid` (a feature) | `uid`, `name`, `bodies`: `[{"body", "faces" (indices in the body's face order), "names" (a name of each face: the feature's own where it has one)}]`, empty when the feature has no faces at the marker; `appearance` when one follows its faces |

```json
{"cmd": "set_feature_appearance", "features": ["F4"], "appearance": "paint_red"}
{"query": "feature_faces", "uid": "F4"}
{"cmd": "set_feature_appearance", "features": ["F4"], "appearance": null}
```

- **The faces of a feature** are those the Timeline's hover highlights, which reads this query: the faces of the bodies at the marker one of whose names is the feature's (`F7:…`), on every body it made or changed. A Move Face's are the faces it moved, which keep their names, found as a face appearance finds its face. The edges a Fillet or a Chamfer was given and the faces next to them are not its faces, nor is a body as a whole. A feature that is suppressed, failed or after the marker has none until it is restored or the marker passes it again.
- **Which appearance a face shows:** its own face appearance first, then that of the last feature in the timeline whose faces it is among and that has one, then its body's. The `bodies` query lists a feature's at the start of the body's `face_appearances` as `{"feature", "appearance", "faces"}` (no `face`), with only the faces of the body it paints, and leaves it out of a body where it paints none; the view, the rendered preview, the faces' colours in STEP, IGES and 3MF files, USDZ and the filament painting of a slicer's 3MF read the same result.
- The `appearances` query lists the features of each appearance as `features` (when there are any); `delete_appearance` takes the links away and answers their features as `features`. Deleting a feature takes its link away; undo brings both back. Discard History, which removes the features, first gives the faces each link paints its appearance as per-face appearances, in the same undo step, so they look the same. Optimize Design keeps an appearance a link names.
- Only a body the linked feature or a later one set has its face names read for a link (a body's shape at the marker is its last setter's): the `bodies` query and `feature_faces` leave the other bodies' faces unread.
- They recompute nothing. The design file keeps them as `"feature_appearances": {"F4": "paint_red"}` (left out when there are none); designs saved before have none and read as they were. Copies of features take their links with them.
- The application's Appearance (Solid › Modify) takes a Timeline feature in its Faces (app/COMMANDS.md, "Appearance of a feature's faces").

## Filament materials of single faces

A face with an appearance of its own can also have a filament material of its own: a slicer's project then prints that face in that material, in the face's colour, instead of in the body's material. A design can so print faces of one body in several filament presets, each with its own values, and the design file holds which face prints in which preset. An appearance that follows a feature's faces has no material of its own: its faces print in the body's material, in their colour.

- **Set and clear.** `set_face_appearance` takes `filament_material` beside `appearance`: a material id (the design's or a built-in one) sets it for the faces given, `null` takes it away (the faces print in the body's material again, their appearance stays), and left out each face keeps the material it has. It is part of the same undo step as the appearance (`Set Appearance of Face of Body1`). A material goes with the face's appearance: `appearance` null (or left out) takes the faces' materials away too, and so does `clear_face_appearances`; a `filament_material` without `appearance`, or beside `expression`, and a material the design does not have are refused.
- **Listed.** The `bodies` query's `face_appearances` entries have `filament_material` when the face has one.
- **Kept.** The design file keeps them by face name beside the face appearances: `"face_materials": {"F2:side(c1[c4,c2])": "pla_translucent"}` (left out when there are none; a file naming a material it does not have is refused). They follow the faces as the face appearances do, and copied designs map them with the feature ids and the materials. Deleting a material takes it from the faces, which keep their appearances; deleting an appearance takes the materials of the faces that had it.
- **Printed.** In a print project ([Faces coloured on their own as a slicer's filament painting](../topics/appearances.md#faces-coloured-on-their-own-as-a-slicers-filament-painting)) each painted filament is a colour and a material: the face's material when it has one, with that material's variant for the printer, filament values and slicers' own keys (the printer and process stay the body's), else the body's. The slots are shared by material and colour across the bodies and faces of the export: a face in the colour and material of another body prints on that body's slot, two faces of one colour in two materials are two slots, and a face in the body's own colour in another material is painted on a slot of that material (its triangles carry its colour). A face whose material and colour are the body's adds none. The same holds for Export, `export` (`model_export`) and Send to Slicer, and for print plates: they share the 3MF writer. Faces with an appearance only print as before, in the body's material in their colour.
