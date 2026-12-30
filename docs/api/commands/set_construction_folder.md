# `set_construction_folder`

Lists construction geometry (a plane, axis, point, coordinate system or curve feature) in a folder of its component's Construction folder in the browser (organization only), or in the Construction folder itself.

A command of [Folders of sketches and construction](../topics/folders-of-sketches-and-construction.md). Run as `{"cmd": "set_construction_folder", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The construction feature |
| `folder` | string or null |  |  | no | The folder's name; null or left out: the Construction folder itself |

## Example

```json
{
  "cmd": "set_construction_folder",
  "folder": "Ribs",
  "uid": "F1"
}
```

## Result

folder.

as `set_sketch_folder`

## In the reference

```json
{"cmd": "set_sketch_folder", "uid": "F1", "folder": "Wing"}
{"cmd": "rename_sketch_folder", "component": "C0", "folder": "Wing", "name": "Left Wing"}
{"cmd": "set_construction_folder", "uid": "F4", "folder": "Ribs"}
```

## Also described in

- [Folders of sketches and construction](../topics/folders-of-sketches-and-construction.md)
