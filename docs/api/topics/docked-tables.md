# Docked tables

A hole table, a parts list (Bill of Materials) and a bend table (every type `is_table` names), an inspection table and a parameter table snap onto the sheet's frame and title block while they are dragged, and a table dropped there stays docked: flush there as its rows and columns change.

- **The outlines.** The frame's inner rectangle (the template's margins), the table inside it: its four corners and four sides. The title block with its revision table's full room (`title_box` up to `title_room`, so that a later revision overlaps nothing), the table outside it: its top (`top`, the table's bottom on it), its left side (`left`, the table's right side on it), its upper left corner (`upper_left`, the table's lower left corner on it), the corner where its top meets the frame's right side (`upper_right`, the table's lower right corner there) and where its left side meets the frame's bottom (`lower_left`, the table's lower right corner there). A template that draws no frame or no title block (`show_frame`, `show_title_block`; Blank draws neither) gives that outline no target; a sheet without a template has the simple frame and title block.
- **The table's box** is what the sheet draws of it on the sheet, its title and its grid, at its current size (a hole table's tags and origin on its view are left out). The `drawing` query's entry gives it as `table_box` (`[[x, y], [x, y]]`, sheet mm).
- **`drawing_snap`** of an `edit_drawing_annotation` with its `move` on a table: where the drag puts the box within 3 mm of a corner (both its sides within reach), the nearest such corner, else of a side, the nearest such side: the answer `{"move", "snapped": true, "dock": {"outline": "frame" | "title_block", "at": …}}` puts the box flush there. A box that would then overlap the title block (the frame's lower right corner while the block is drawn), or that lies beside a side rather than along it, does not snap to it. This snap goes before Snap to Grid; out of every outline's reach the grid's snap (or none) as before. `free` (Shift or Alt) skips both; `together` (several selected items dragged by one snap) keeps to the grid.
- **The dock** is kept in the table's settings (`table.dock`, `{"outline", "at"}`; `at` one of `upper_left`, `upper_right`, `lower_left`, `lower_right`, `top`, `bottom`, `left`, `right`; the title block takes only `top`, `left`, `upper_left`, `upper_right` and `lower_left`, the others refused in words). `edit_drawing_annotation`'s `table.dock` sets it (`null` sets the table free where it is drawn); a `move` or an `at` without it leaves the table free (a drag dropped off every snap), each starting from where the sheet draws the table. A drag dropped on a snap is one step named as a move (`Move parts list 1 of Drawing1`): the application gives the answer's `move` and `{"table": {"dock": …}}`.
- **Drawn.** Whenever the sheet is drawn, a docked table's place is worked out from its dock and its box as it is then: along a side the table keeps its place's other coordinate. So a table on the frame's upper right corner keeps that corner when a column or a row is added, one on the title block's top grows upward (with its header on top too), and a docked table follows a change of the sheet's size or template. The entry's `table.place` is the place it is drawn at; the stored `place` is not rewritten. An outline the sheet no longer draws leaves the table at its stored place, the dock kept.
- **Unchanged:** a table without `dock` (every design saved before: read and written as before), Snap to Grid of views, texts and annotations, a table's drag where no outline is within reach, the exports apart from where a docked table stands.

```json
{"query": "drawing_snap", "command": {"cmd": "edit_drawing_annotation",
  "drawing": "D1", "annotation": 1, "move": [58.5, 166]}}
→ {"move": [60, 167], "snapped": true,
   "dock": {"outline": "frame", "at": "upper_right"}}
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 1,
 "move": [60, 167], "table": {"dock": {"outline": "frame", "at": "upper_right"}}}
```

The application: app/COMMANDS.md.
