# `rename_construction_folder`

Renames a folder of a component's Construction folder in the browser: everything in it takes the new name. Refused when another of its folders has the name.

A command of [Folders of sketches and construction](../topics/folders-of-sketches-and-construction.md). Run as `{"cmd": "rename_construction_folder", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The component: its uid (C2; C0 the root) or name |
| `folder` | string |  |  | yes | The folder's name |
| `name` | string |  |  | yes | Its new name |

## Example

```json
{
  "cmd": "rename_construction_folder",
  "component": "C0",
  "folder": "Ribs",
  "name": "Rib Planes"
}
```

## Result

folder.

as `rename_sketch_folder`, for the component's construction geometry

## Refusals and errors

- Refused when another of its folders has the name.
