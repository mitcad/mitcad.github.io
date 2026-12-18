# The drawing book

A design keeps a **drawing book**: a print set of drawings that already exist, of the design itself and of the designs it links (its linked components' files; library parts are not offered), in the book's order, with a title and an optional cover page. It keeps references, never copies: each drawing by `source`, the linked design's file as its link saves it (relative to the design's folder; left out or null for the design's own drawing), and `drawing`, its id there (`D3`), with `name`, its name when it was chosen. Cut sheets are not offered. It is saved with the design (`drawing_book`, when anything of it is set).

| Command | Fields | Result |
|---|---|---|
| `set_drawing_book` | `title` (on the cover page), `cover` (false: a cover page with the title before the first sheet), `drawings` (`[{source, drawing, name}]`, all of them in the book's order); each field given replaces the book's | `changed`, `drawings` (the count); undo step `Edit Drawing Book` |

```json
{"cmd": "set_drawing_book", "title": "Project", "cover": true,
 "drawings": [{"source": "b.mitcad", "drawing": "D1", "name": "Drawing1"},
              {"source": "a.mitcad", "drawing": "D1", "name": "Drawing1"},
              {"drawing": "D1"}]}
```

A design's own drawing without `name` takes its name. The undo step recomputes nothing; a book as it was is no step. A drawing listed twice, or a `source` that is empty, is refused. The drawings are not looked up by the command (a linked file may be unreadable for the moment); the `drawing_book` query checks them.

`{"query": "drawing_book", "base": "<the design file's folder>"}` (`base` left out: the folder the design was read from):

| Field | Meaning |
|---|---|
| `title`, `cover` | as kept |
| `drawings` | the book's drawings in its order: `source`, `design` (the file's name; empty for the design itself), `drawing`, `name` (its current name, or as kept when it is gone), `sheets` (its current count; 0 when it is gone), `source_index` (its source in `sources`; null when its design is not linked any more), `problem` when it cannot be printed |
| `problems` | the drawings' problems: `Drawing1 is no longer in b.mitcad`, `Drawing1 of b.mitcad: b.mitcad is no longer linked in this design`, `Drawing1 of a.mitcad: cannot read a.mitcad: …`, `Assembly is no longer in this design` |
| `sources` | what can go into the book: the design itself first (`source` null), then each linked design once, in the order of the components that link it (several components or placements linked to one file are one source): `source` (the first link's path), `design`, `file` (the file it is followed to), `components` (the linked components' names), `drawings` (`drawing`, `name`, `component_name`, `sheets`), `problem` when the file is not followed (outside the project) or cannot be read |

A linked design's drawings are read from its file as it is (read only), so a drawing added, renamed or deleted there and saved shows in the next answer.

`{"query": "drawing_book_sheets", "folder": "<folder>", "base": "…", "title": "<the design's name>"}` writes every sheet of the book's drawings as an SVG file into `folder` (made when missing), in the book's order and each drawing's sheets in theirs, drawn as `export_drawing` draws them: the design's own drawings on a copy of the design (`title`: their title where they have none of their own), a linked design's on the design read from its file and evaluated on a kernel of its own (its file's name as that title). No design changes. Result: `title`, `cover`, `drawings` (as the `drawing_book` query's, `sheets` the sheets written) and `files` (`file`, `source`, `design`, `drawing`, `name`, `sheet` from 1). Refused while the book is empty ("the drawing book has no drawing; choose its drawings first") or names a drawing that cannot be printed ("the drawing book cannot be printed: Drawing1 is no longer in b.mitcad").

Both queries read other designs' files (API class file IO); the command is the model's own. The application's File › Drawing Book… ("Drawing book") shows the first query, sets the book and prints the second's sheets with an optional cover page first.
