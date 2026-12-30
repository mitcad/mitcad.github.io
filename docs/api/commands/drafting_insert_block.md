# `drafting_insert_block`

Inserts a reference of a 2D drafting block on top of a drawing's model space or a sheet's paper space: its insertion point, scale, rotation and a rectangular array of copies, and its attributes' values (those left out take their defaults). The block stays one definition however many references show it. One undo step.

A command of [2D drafting: a block from a list or a file](../topics/2d-drafting-a-block-from-a-list-or-a-file.md). Run as `{"cmd": "drafting_insert_block", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number |  |  | yes |  |
| `block` | string |  |  | yes | The block, by name or handle |
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `base` | string |  |  | no | The design's folder a relative file is read against. Goes with file; leave it out |
| `column_spacing` | number |  |  | no | Between the columns, in the reference's own directions |
| `columns` | integer |  |  | no |  |
| `file` | string |  |  | no | A .dxf, .dwg or .mitcad file the block is taken from by its name there, copied in with what it needs. File IO: MCP refuses it; leave it out |
| `file_drawing` | string |  |  | no | The drawing of a .mitcad file holding the block, by id or name. Goes with file; leave it out |
| `layer` | string |  |  | no | Its layer, by name or handle; left out, the current one |
| `rotation` | number | rad |  | no | Radians, counter-clockwise |
| `row_spacing` | number |  |  | no |  |
| `rows` | integer |  |  | no |  |
| `scale` | number or array of number |  |  | no | One scale for both directions, or [x, y]; not 0; 1 by default |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the model space |
| `values` | object |  |  | no | Attribute values by tag (any case) |

## Example

```json
{
  "at": [
    100,
    0
  ],
  "block": "Door",
  "cmd": "drafting_insert_block",
  "drawing": "D1",
  "rotation": 0.5,
  "scale": 2,
  "values": {
    "NUMBER": "D7"
  }
}
```

## Result

drawing, handle.

## Refusals and errors

- A block that holds an external reference is refused in words (attach its drawing instead).
- `file_drawing`: a design's drawing, by id or name; left out, the one drawing of the design that has a block of that name (refused in words when several have one).
- `file_drawing` without `file` is refused.
- With `file` it reads a file: class file IO (MCP refuses it).
- Refused in words for a file that is not there or not one of these, or that cannot be read.

## In the reference

Insert places a block of the drawing or of another file: a `.dxf` or `.dwg` file's drawing, or a drawing of a MitCad design (`.mitcad`, read only: its saved definitions, nothing built). A file's block is copied into the drawing with the blocks it holds and the layers, line types, text, dimension and other styles they use, merged by name as `drafting_bind_xref`'s `insert` mode merges: an entry the drawing has of a name stays the drawing's, a missing one is copied. Nothing stays linked to the file and the file is not changed. A block whose name the drawing has already is the drawing's own (nothing is copied), and the answer says so in words. A block that holds an external reference is refused in words (attach its drawing instead). The reference is scaled from the file's unit to the space's (25.4 for an inch file's block in a millimetre model space; 1 when either is unitless), times the scale given.

The blocks offered are the named ones: neither anonymous (a dimension's, a hatch's), nor an external reference, nor one an external reference brought (`<reference>|<name>`). `drafting_blocks` marks them in the drawing with `"insertable": true`.

`drafting_insert_block` takes three more fields:

```json
{"cmd": "drafting_insert_block", "drawing": "D1", "block": "Door",
 "at": [100, 0], "file": "library/doors.dxf", "base": "/home/me/project"}
{"cmd": "drafting_insert_block", "drawing": "D1", "block": "Door",
 "at": [100, 0], "file": "library.mitcad", "file_drawing": "Drawing2",
 "base": "/home/me/project"}
```

- `file`: the `.dxf`, `.dwg` or `.mitcad` file, a relative path against `base` (the design's folder); `block` is then the block's name in the file (any case). `file_drawing`: a design's drawing, by id or name; left out, the one drawing of the design that has a block of that name (refused in words when several have one). `file_drawing` without `file` is refused.
- The copy and the reference are one undo step. Answer with `file`: `drawing`, `handle` (the reference), `block` (the drawing's block placed), `kept` (the drawing's own block of that name was used) and `note` (what a person is told then, or null).
- With `file` it reads a file: class file IO (MCP refuses it).

The command line's Insert does the same: at **Block name** a file's path (where the app lets the command line read files, `drafting_command_line`'s `base`) gives **Drawing of the design** (a design with more than one drawing that has blocks; its id or name) and **Block name in the file** (the file's only block offered as the default), then the insertion point and the rest as for a block of the drawing; its note says when the drawing's own block of the name was placed. A name of the drawing's own blocks is found first, in any case and with spaces around it.

### `drafting_file_blocks` query

```json
{"query": "drafting_file_blocks", "file": "library.mitcad",
 "base": "/home/me/project"}
```

- `file` (a relative path against `base`): `.dxf`, `.dwg` or `.mitcad`.
- Answer: `file` (absolute), `design` (a `.mitcad` file), `drawings`: a DXF or DWG file's one (`id` null, `name` the file's name without its extension) or each drawing of the design (`id`, `name`), each with its `blocks` (the blocks offered, by name without case): `name`, `description`, `entities` (how many), `attributes` (how many values a reference asks for), `blocks` (the names of the blocks it holds).
- Refused in words for a file that is not there or not one of these, or that cannot be read. Class file IO.

## Also described in

- [2D drafting › Blocks › `drafting_insert_block`](../topics/2d-drafting.md#drafting_insert_block)
