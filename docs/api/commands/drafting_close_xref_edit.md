# `drafting_close_xref_edit`

Closes the external reference edited in place in a drawing's 2D drafting, one undo step. save false discards the changes and writes nothing. Save (the default) writes the working set back into the reference's file and reloads every reference of it: file IO, which MCP refuses; give save false.

A command of [2D drafting › References clipped, opened and edited › `drafting_close_xref_edit`](../topics/2d-drafting.md#drafting_close_xref_edit). Run as `{"cmd": "drafting_close_xref_edit", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `base` | string |  |  | no | The design's folder, which Save needs. File IO: MCP refuses it; leave it out |
| `leave_out_bodies` | boolean |  |  | no | Save also without the 3D content of a .dwg that cannot be put back into it unchanged (default false: such a save is refused, nothing written) |
| `save` | boolean |  |  | no | Save back (the default, file IO: refused through MCP) or discard (false) |

## Example

```json
{
  "cmd": "drafting_close_xref_edit",
  "drawing": "D1",
  "save": false
}
```

## Result

drawing, saved (null when discarded).

## Refusals and errors

- Refused in words when no reference is edited, or when the file cannot be written (the edit stays open).
- The 3D bodies of a `.dwg` go back into it unchanged; when one cannot, Save is refused, nothing is written and the message names them, unless `leave_out_bodies` (default false) says to save without them.
- **MCP and the CLI.** MCP may clip, set the clip frame and open and discard an edit (without `base`); Save, an edit opened with `base` and `drafting_xref_file` read or write files, which MCP refuses by their class (`command_class_with`).
- Save (the default) writes the working set back into the reference's file and reloads every reference of it: file IO, which MCP refuses; give save false.

## In the reference

```json
{"cmd": "drafting_close_xref_edit", "drawing": "D1", "base": "C:/projects/house"}
{"cmd": "drafting_close_xref_edit", "drawing": "D1", "save": false}
{"cmd": "drafting_close_xref_edit", "drawing": "D1", "base": "C:/projects/house", "leave_out_bodies": true}
```

Closes the reference edited in place, one undo step: `save` (the default; file IO, `base` needed) writes it back as above, `false` discards it. Refused in words when no reference is edited, or when the file cannot be written (the edit stays open). Result: `drawing`, `saved` (null when discarded; else `name`, `file`, `backup`, `changed`, `added`, `erased`, `reloaded`, and `bodies_left_out` when any were). The 3D bodies of a `.dwg` go back into it unchanged; when one cannot, Save is refused, nothing is written and the message names them, unless `leave_out_bodies` (default false) says to save without them.

`drafting_xrefs` adds, for each external reference, `writable` (its file and folder) and `references` (each reference of it in the spaces: `handle`, `paper` (a paper space's key, null for the model space), `clip`), and for the drawing `clip_frame` and `editing` (as above, null when no reference is edited). The command line's `drafting_command_line` takes `unsaved` too, for Edit Reference.

**MCP and the CLI.** MCP may clip, set the clip frame and open and discard an edit (without `base`); Save, an edit opened with `base` and `drafting_xref_file` read or write files, which MCP refuses by their class (`command_class_with`). The app does them, and so does `mitcad-cli run --open design.mitcad --save …` with a command script whose lines give `base`.
