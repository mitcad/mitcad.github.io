# `rename_body_folder`

Renames a folder of a component's Bodies folder in the browser: every body of the component in it takes the new name. Refused when another of its folders has the name.

A command of [Folders and order of occurrences › Folders of a component's occurrences](../topics/folders-and-order-of-occurrences.md#folders-of-a-components-occurrences). Run as `{"cmd": "rename_body_folder", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The component: its uid (C2; C0 the root) or name |
| `folder` | string |  |  | yes | The folder's name |
| `name` | string |  |  | yes | Its new name |

## Example

```json
{
  "cmd": "rename_body_folder",
  "component": "C0",
  "folder": "Glass",
  "name": "Panes"
}
```

## Result

folder.

`folder` (the new name, trimmed); the same for a folder of the component's Bodies folder: every body of the component at the marker in it takes the name (`Rename Glass to Panes`)

## Refusals and errors

- Refused when another of its folders has the name.

## Also described in

- [Folders and order of occurrences › Folders of a component's occurrences](../topics/folders-and-order-of-occurrences.md#folders-of-a-components-occurrences)
