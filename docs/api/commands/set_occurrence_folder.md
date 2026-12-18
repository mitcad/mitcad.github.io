# `set_occurrence_folder`

Lists an occurrence in a folder of its parent component's occurrences in the browser (organization only; a folder is a name the occurrences in it share, gone when none has it), or in no folder. Refused inside a linked component.

A command of [Folders and order of occurrences › Folders of a component's occurrences](../topics/folders-and-order-of-occurrences.md#folders-of-a-components-occurrences). Run as `{"cmd": "set_occurrence_folder", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: its uid (O3), name (Bracket:1) or path from the root (O1/O4) |
| `folder` | string or null |  |  | no | The folder's name; null or left out: in no folder |

## Example

```json
{
  "cmd": "set_occurrence_folder",
  "folder": "Frame",
  "occurrence": "Rail:1"
}
```

```json
{
  "cmd": "set_occurrence_folder",
  "occurrence": "Rail:1"
}
```

## Result

folder.

`folder` (the occurrence's folder after it, or null); undo step `Move Rail:1 to Frame` / `Take Rail:1 out of its Folder` unless nothing changes; nothing recomputed

## Refusals and errors

- Refused inside a linked component.
