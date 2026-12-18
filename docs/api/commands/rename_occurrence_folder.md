# `rename_occurrence_folder`

Renames a folder of a component's occurrences in the browser: every occurrence in it takes the new name. Refused when another of the component's folders has the name.

A command of [Folders of a component's occurrences](../topics/folders-of-a-components-occurrences.md). Run as `{"cmd": "rename_occurrence_folder", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The component: its uid (C2; C0 the root) or name |
| `folder` | string |  |  | yes | The folder's name |
| `name` | string |  |  | yes | Its new name |

## Example

```json
{
  "cmd": "rename_occurrence_folder",
  "component": "C0",
  "folder": "Frame",
  "name": "Profiles"
}
```

## Result

folder.

Effect: every occurrence of the component in the folder takes the name; undo step `Rename Frame to Profiles`, none for the same name; nothing recomputed

## Refusals and errors

- Refused when another of the component's folders has the name.

## Also described in

- [Folders of a component's occurrences](../topics/folders-of-a-components-occurrences.md)
