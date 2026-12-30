# `rename_sketch_folder`

Renames a folder of a component's Sketches folder in the browser: every sketch in it takes the new name. Refused when another of its folders has the name.

A command of [Folders of sketches and construction](../topics/folders-of-sketches-and-construction.md). Run as `{"cmd": "rename_sketch_folder", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The component: its uid (C2; C0 the root) or name |
| `folder` | string |  |  | yes | The folder's name |
| `name` | string |  |  | yes | Its new name |

## Example

```json
{
  "cmd": "rename_sketch_folder",
  "component": "C0",
  "folder": "Wing",
  "name": "Left Wing"
}
```

## Result

folder.

`folder` (the new name, trimmed); every sketch of the component in the folder takes the name; undo step `Rename Wing to Left Wing`, none for the same name

## Refusals and errors

- Refused when another of its folders has the name.

## In the reference

```json
{"cmd": "set_sketch_folder", "uid": "F1", "folder": "Wing"}
{"cmd": "rename_sketch_folder", "component": "C0", "folder": "Wing", "name": "Left Wing"}
{"cmd": "set_construction_folder", "uid": "F4", "folder": "Ribs"}
```

## Also described in

- [Folders of sketches and construction](../topics/folders-of-sketches-and-construction.md)
