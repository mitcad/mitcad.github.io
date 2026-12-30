# `set_sketch_folder`

Lists a sketch or 3D sketch in a folder of its component's Sketches folder in the browser (organization only; a folder is a name the sketches in it share, gone when none has it), or in the Sketches folder itself.

A command of [Folders of sketches and construction](../topics/folders-of-sketches-and-construction.md). Run as `{"cmd": "set_sketch_folder", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The sketch or 3D sketch |
| `folder` | string or null |  |  | no | The folder's name; null or left out: the Sketches folder itself |

## Example

```json
{
  "cmd": "set_sketch_folder",
  "folder": "Wing",
  "uid": "F1"
}
```

## Result

folder.

`folder` (its folder after it, or null); undo step `Move Sketch1 to Wing` / `Take Sketch1 out of its Folder` unless nothing changes

## In the reference

```json
{"cmd": "set_sketch_folder", "uid": "F1", "folder": "Wing"}
{"cmd": "rename_sketch_folder", "component": "C0", "folder": "Wing", "name": "Left Wing"}
{"cmd": "set_construction_folder", "uid": "F4", "folder": "Ribs"}
```

## Also described in

- [Folders of sketches and construction](../topics/folders-of-sketches-and-construction.md)
