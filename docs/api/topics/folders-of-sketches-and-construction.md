# Folders of sketches and construction

A sketch or construction geometry can be listed in a folder of its component's Sketches or Construction folder in the browser, as a body can in one of its Bodies folder ([Folders of the Bodies folder](../topics/visibility-and-display.md#folders-of-the-bodies-folder)): organization only, like a name. It changes no geometry, timeline, drawing or export, and nothing is recomputed.

| Command | Fields | Result |
|---|---|---|
| `set_sketch_folder` | `uid` (a sketch or 3D sketch), `folder` (a name; null or left out: the Sketches folder itself) | `folder` (its folder after it, or null); undo step `Move Sketch1 to Wing` / `Take Sketch1 out of its Folder` unless nothing changes |
| `rename_sketch_folder` | `component` (uid or name), `folder`, `name` | `folder` (the new name, trimmed); every sketch of the component in the folder takes the name; undo step `Rename Wing to Left Wing`, none for the same name |
| `set_construction_folder` | `uid` (a feature of the Construction folder: a construction plane, axis or point, a coordinate system, a curve feature), `folder` (a name; null or left out: the Construction folder itself) | as `set_sketch_folder` |
| `rename_construction_folder` | `component` (uid or name), `folder`, `name` | as `rename_sketch_folder`, for the component's construction geometry |

```json
{"cmd": "set_sketch_folder", "uid": "F1", "folder": "Wing"}
{"cmd": "rename_sketch_folder", "component": "C0", "folder": "Wing", "name": "Left Wing"}
{"cmd": "set_construction_folder", "uid": "F4", "folder": "Ribs"}
```

- A folder is a name: the sketches of a component with the same `folder` share it, and so does its construction geometry, each kind by itself; a folder nothing names is gone. Folders do not nest. Names are trimmed.
- **Refused:** an empty name; a feature of the other kind or of neither (`Plane1 is not a sketch`, `Sketch1 is not construction geometry`); a rename of a folder the component does not have there, or to a name another of its folders of that kind has.
- The `timeline` and `feature` queries list `"folder"` for a feature in one (left out otherwise), `datums` and `datum` for construction geometry.
- Several go into a folder by an array of these commands, one undo step.
- `reorder_folder` changes the order of the folders ([Folders of a component's occurrences](../topics/folders-and-order-of-occurrences.md#folders-of-a-components-occurrences)).
- An item in a construction set keeps its folder; the browser lists it in the set, and in the folder again once it is out of the set.
- A feature moved to another component keeps its folder's name there. A copy of a component brings the folders, a copied sketch (Paste) is in none.
- The design file keeps it on the feature's entry (`"folder": "Wing"`, left out when in none; another value than text is refused, one on another feature type is not read). A build before these folders refuses a design that has one. A design comparison lists it as a `folder` change, and an exported script sets it.
