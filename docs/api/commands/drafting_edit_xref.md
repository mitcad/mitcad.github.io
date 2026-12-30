# `drafting_edit_xref`

Opens an external reference of a drawing's 2D drafting for editing in place, one undo step: the reference is hidden and its entities copied into the space where it shows them as the working set; every other entity of the drawing is locked (drawn faded, snapped to, but not selected, changed or erased) until drafting_close_xref_edit. A nested reference is reached through nested. Saving it back writes the reference's file, which MCP refuses; MCP may discard the edit.

A command of [2D drafting › References clipped, opened and edited › `drafting_edit_xref`](../topics/2d-drafting.md#drafting_edit_xref). Run as `{"cmd": "drafting_edit_xref", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `reference` | string |  |  | yes | The external reference picked, by its handle in the space |
| `base` | string |  |  | no | The design's folder, to check the reference's file first. File IO: MCP refuses it; leave it out |
| `nested` | array of string |  |  | no | Nested references under it to go through, outermost first, by their handles in the blocks holding them; the last is edited |
| `sheet` | integer |  |  | no | A sheet (from 0): the reference is in its paper space; left out, in the model space |
| `unsaved` | array of string |  |  | no | Drawing files open with changes not saved, which are refused; the app gives them |

## Example

```json
{
  "cmd": "drafting_edit_xref",
  "drawing": "D1",
  "reference": "2A0"
}
```

## Result

drawing, editing (block, name, path, reference, working).

## Refusals and errors

- Saving it back writes the reference's file, which MCP refuses; MCP may discard the edit.

## In the reference

```json
{"cmd": "drafting_edit_xref", "drawing": "D1", "reference": "2A0", "base": "C:/projects/house"}
{"cmd": "drafting_edit_xref", "drawing": "D1", "reference": "2A0", "nested": ["2B4"], "base": "C:/projects/house"}
```

Opens the external reference `reference` (or the last of `nested` under it) for editing in place, one undo step. With `base` (file IO) its file is checked first as above and the file's handles are paired with the working set; without it (as MCP opens it) nothing is read and the file is checked when it is saved. `unsaved`: drawing files open in the app with changes not saved. Result: `drawing`, `editing` (`block`, `name`, `path`, `reference`, `working`). `drafting_xrefs` and `drafting_blocks` (`editing.xref`, the path) give a running reference edit.
