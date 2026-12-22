# 2D drafting: a block from a list or a file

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

## `drafting_file_blocks` query

```json
{"query": "drafting_file_blocks", "file": "library.mitcad",
 "base": "/home/me/project"}
```

- `file` (a relative path against `base`): `.dxf`, `.dwg` or `.mitcad`.
- Answer: `file` (absolute), `design` (a `.mitcad` file), `drawings`: a DXF or DWG file's one (`id` null, `name` the file's name without its extension) or each drawing of the design (`id`, `name`), each with its `blocks` (the blocks offered, by name without case): `name`, `description`, `entities` (how many), `attributes` (how many values a reference asks for), `blocks` (the names of the blocks it holds).
- Refused in words for a file that is not there or not one of these, or that cannot be read. Class file IO.
